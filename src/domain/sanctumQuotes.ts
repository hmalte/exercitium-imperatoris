// Quotes for the Sanctum header, shown above the body heatmap.
//
// Rotates daily via the same date-hash trick used on the Altar, so the user
// sees a stable line across a day and a fresh one tomorrow.
//
// This pool used to be per-muscle: a Record<Muscle, string[]> with three
// lines each, keyed off the most-worked muscle, so the chest lines talked
// about bearing the Aquila and the forearm lines about gripping a bolter.
// That only worked because the lines were written for this plugin. Real
// published quotes are not muscle-specific and never will be, so keying the
// pool by muscle would mean either inventing lines again or mapping arbitrary
// quotes onto arbitrary muscles and pretending the match means something.
// The pool is flat instead. `mostWorkedMuscle` survives because the header
// still needs to know whether anything has been trained at all.
//
// Source: Warhammer 40,000 "Thought for the Day" maxims, as collected on
// Lexicanum. In-universe aphorisms with no named speaker, hence no
// attribution — see src/seed/quotes.ts for the same reasoning at length.
// Selected for lines about the body, labour and endurance, and kept
// disjoint from the Altar pools so the two surfaces never echo each other.
//
// Text is verbatim. Several of these have no closing full stop and some
// capitalise oddly; that is how they are published, and normalising them
// would be the first step back toward writing them myself.

import type { Muscle } from "./schemas";

export const SANCTUM_QUOTES: string[] = [
  "Faith is the strongest shield.",
  "In the blazing furnace of battle we shall forge anew the iron will of yet a stronger race.",
  "Let faith protect your mind and metal your flesh",
  "Only the insane have strength enough to prosper.",
  "Success is measured in blood; yours or your enemy's.",
  "The justice of your action is measured by the strength of your conviction.",
  "The most deviant mind is often concealed in an unblemished body.",
  "Vigilance is the brother of truth",
  "Vigilance is your shield",
  "We must be as unsleeping in vigilance, swift in judgement, merciless in deed.",
  "We must endure the present so that those who follow may continue our endeavours.",
  "Your freedom must be bought in the currency of toil, tears and blood; a price all men can pay.",
];

// Fallback when nothing has been trained yet in the window (new user, or a
// long LoA). Keeps the header alive so the Sanctum never feels empty.
export const UNTRAINED_FALLBACK_QUOTE =
  "The man who has nothing can still have faith";

// Given the current rollup, return the muscle with the most effective sets.
// Ties break by the order muscles appear in the MUSCLES tuple (stable and
// predictable rather than locale-sensitive alphabetical).
export function mostWorkedMuscle(
  rows: { muscle: Muscle; sets: number }[],
): Muscle | null {
  let best: { muscle: Muscle; sets: number } | null = null;
  for (const r of rows) {
    if (r.sets <= 0) continue;
    if (!best || r.sets > best.sets) best = r;
  }
  return best ? best.muscle : null;
}
