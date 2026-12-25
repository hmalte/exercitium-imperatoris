// Pure domain logic for date math, streak tracking, and rotation.
//
// Why this file exists in isolation:
//   Everything here is a pure function operating on plain data (no Obsidian
//   APIs, no vault, no UI). That lets us unit-test the hardest rules of the
//   app — "am I in a streak?", "which day of the split is next?" — without
//   spinning up Obsidian. If these rules are wrong,
//   every UI piece built on top is wrong, so we lock them down first.
//
// All dates are ISO 8601 calendar strings ("YYYY-MM-DD"). They sort
// lexicographically — "2026-03-09" < "2026-03-10" — which means we can
// compare them with plain < and > operators without parsing. When we DO need
// to add days or count days between, we parse to UTC midnight (see helpers
// below) to dodge local timezone / DST drama.

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** ISO 8601 calendar date, format "YYYY-MM-DD". Timezone-agnostic. */
export type ISODate = string;

/** One completed training session. Written to disk as a markdown file, but
 *  this module never touches disk — it just consumes the parsed shape. */
export type Session = {
  /** Calendar date the session happened. */
  date: ISODate;
  /** Position within the rotation (0-indexed). Null for sessions that do
   *  not advance it — standalone cardio and freestyle. */
  rotationPosition: number | null;
};

/** A user-declared Leave of Absence — a range of days where the streak pauses. */
export type LoA = {
  /** First day of leave (inclusive). */
  start: ISODate;
  /** Last day of leave (inclusive). */
  end: ISODate;
};

// -----------------------------------------------------------------------------
// Date helpers
// -----------------------------------------------------------------------------
//
// We parse ISO dates as UTC midnight. Two "2026-03-08" strings always
// represent the same instant, and (ms diff) / 86_400_000 always yields a
// whole number of days — no DST hour-shift landmines.

function parseISO(d: ISODate): Date {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, day));
}

function formatISO(d: Date): ISODate {
  return d.toISOString().slice(0, 10);
}

/** Add `n` days to an ISO date. `n` may be negative. */
export function addDays(d: ISODate, n: number): ISODate {
  const dt = parseISO(d);
  dt.setUTCDate(dt.getUTCDate() + n);
  return formatISO(dt);
}

/** Whole days from `a` to `b` (i.e. b - a). Negative if `b` is before `a`. */
export function daysBetween(a: ISODate, b: ISODate): number {
  const ms = parseISO(b).getTime() - parseISO(a).getTime();
  return Math.round(ms / 86_400_000);
}

// -----------------------------------------------------------------------------
// Leave of Absence queries
// -----------------------------------------------------------------------------

/** True if `date` falls inside any LoA range (inclusive on both ends). */
export function isInLeaveOfAbsence(date: ISODate, loas: LoA[]): boolean {
  return loas.some((loa) => date >= loa.start && date <= loa.end);
}

// -----------------------------------------------------------------------------
// Window helpers
// -----------------------------------------------------------------------------

/** Sessions whose date is within [startDate, endDate] (both inclusive). */
export function sessionsInRange(
  sessions: Session[],
  startDate: ISODate,
  endDate: ISODate,
): Session[] {
  return sessions.filter((s) => s.date >= startDate && s.date <= endDate);
}

/**
 * Walk backwards from `endDate` until we've collected `days` non-off days,
 * then return the inclusive [start, end] window.
 *
 * If `endDate` itself is an off day, it's still included in the span — but
 * the `days` counter only advances on non-off days. So the span may be
 * longer than `days`, but contains exactly `days` on-days.
 */
export function effectiveWindow(
  endDate: ISODate,
  days: number,
  offRanges: LoA[],
): { start: ISODate; end: ISODate } {
  let onCount = 0;
  let cursor = endDate;
  while (onCount < days) {
    if (!isInLeaveOfAbsence(cursor, offRanges)) onCount++;
    if (onCount < days) cursor = addDays(cursor, -1);
  }
  return { start: cursor, end: endDate };
}

/**
 * Calendar days spanned by the most recent `trainingDays` non-off days.
 *
 * Volume is a weekly RATE, so the denominator has to be days that were
 * available for training. Measuring a plain trailing seven days across a
 * declared Leave of Absence divides real work by a week spent away, and the
 * result reads as a collapse that never happened.
 *
 * Feed the return value to computeMuscleStats as its window, and divide the
 * resulting sets by `trainingDays` rather than by this span.
 */
export function trainingSpanDays(
  today: ISODate,
  trainingDays: number,
  offRanges: LoA[],
): number {
  const { start } = effectiveWindow(today, trainingDays, offRanges);
  return daysBetween(start, today) + 1;
}

// -----------------------------------------------------------------------------
// Streak
// -----------------------------------------------------------------------------

const STREAK_WINDOW_DAYS = 7;
/**
 * Strength sessions required inside the rolling window to count as a streak.
 *
 * Three, matching the plan's weekly success condition (one full turn of the
 * push/pull/legs rotation). This was 4, which was set when the app assumed a
 * 5-day split — on a 3-day rotation it made the streak unreachable, so the
 * Altar reported "0 days" no matter how faithfully the plan was followed.
 * Keep this in step with THREE_SESSION_WEEK_THRESHOLD in achievements.ts;
 * a streak the user can't hold while meeting their weekly goal is a lie.
 */
const STREAK_MIN_SESSIONS = 3;

/**
 * True if `date` qualifies as "in a streak": the rolling window of the last
 * 7 non-off days (ending on the most recent non-off day at or before `date`)
 * contains ≥3 strength sessions.
 *
 * If `date` itself is an off day (LoA or cardio week), we ask the question
 * as of the last non-off day before it — streak status is frozen during
 * off periods, not broken.
 */
export function isInStreakOn(
  date: ISODate,
  sessions: Session[],
  loas: LoA[],
): boolean {
  const offRanges = loas;

  // Back up to the most recent non-off day at or before `date`.
  let anchor = date;
  while (isInLeaveOfAbsence(anchor, offRanges)) {
    anchor = addDays(anchor, -1);
    // Guard rail: if we've walked back >10 years (e.g. malformed infinite LoA),
    // bail out and say "no streak" rather than looping forever.
    if (daysBetween(anchor, date) > 3650) return false;
  }

  const { start } = effectiveWindow(anchor, STREAK_WINDOW_DAYS, offRanges);
  const inWindow = sessions.filter(
    (s) => s.date >= start && s.date <= anchor,
  );
  return inWindow.length >= STREAK_MIN_SESSIONS;
}

/**
 * Consecutive days (walking backwards from `today`, skipping off days) where
 * the streak condition has held. Returns 0 if not currently in a streak.
 */
export function computeCurrentStreak(
  sessions: Session[],
  loas: LoA[],
  today: ISODate,
): number {
  const offRanges = loas;

  // If today is an off day, freeze at the most recent non-off day.
  let cursor = today;
  while (isInLeaveOfAbsence(cursor, offRanges)) {
    cursor = addDays(cursor, -1);
  }

  let count = 0;
  while (isInStreakOn(cursor, sessions, loas)) {
    count++;
    // Step back one non-off day.
    cursor = addDays(cursor, -1);
    while (isInLeaveOfAbsence(cursor, offRanges)) {
      cursor = addDays(cursor, -1);
    }
    // Safety: bail if something upstream is malformed (shouldn't hit this).
    if (count > 10_000) break;
  }
  return count;
}

/**
 * Peak streak value across the user's entire history, measured by walking
 * day-by-day from the first session to `today`. Off days don't advance or
 * break the streak; they're invisible to the counter.
 */
export function bestStreakEver(
  sessions: Session[],
  loas: LoA[],
  today: ISODate,
): number {
  if (sessions.length === 0) return 0;
  const firstDate = sessions.map((s) => s.date).sort()[0];
  const offRanges = loas;

  let best = 0;
  let current = 0;
  let cursor = firstDate;
  while (cursor <= today) {
    if (isInLeaveOfAbsence(cursor, offRanges)) {
      // Off day — leave `current` untouched.
    } else if (isInStreakOn(cursor, sessions, loas)) {
      current++;
      if (current > best) best = current;
    } else {
      current = 0;
    }
    cursor = addDays(cursor, 1);
  }
  return best;
}

// -----------------------------------------------------------------------------
// Rotation
// -----------------------------------------------------------------------------

/**
 * Next position in the rotation. Sessions that carry no rotation position --
 * standalone cardio and freestyle -- are invisible here and do not advance
 * it. If there's no history, start at position 0.
 */
export function nextRotationPosition(
  sessions: Session[],
  rotationLength = 5,
): number {
  const strengthSessions = sessions
    .filter((s) => typeof s.rotationPosition === "number")
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  if (strengthSessions.length === 0) return 0;
  const last = strengthSessions[strengthSessions.length - 1];
  return ((last.rotationPosition as number) + 1) % rotationLength;
}
