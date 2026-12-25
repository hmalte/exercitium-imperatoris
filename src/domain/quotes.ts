// The Altar quote type.
//
// A quote is either a bare string or a {text, source} pair. That union exists
// because the two kinds of material in the pools genuinely differ: Imperial
// "Thought for the Day" maxims and Darkest Dungeon narration are in-universe
// aphorisms that nobody said, while the historical lines were written by a
// named person. Attribution is a speaker or it is absent — never a book, never
// a genre label like "Imperial Proverb".
//
// Keeping both shapes in one pool, rather than adding a third pool, means the
// streak logic, the daily rotation and the vault's two JSON files all stay
// exactly as they were. The user can mix both shapes freely when editing
// `quotes/pro_emperor.json` and `quotes/disavowal.json` by hand.

export type Quote = string | { text: string; source: string };

export function quoteText(q: Quote): string {
  return typeof q === "string" ? q : q.text;
}

/** The speaker, or null for the unattributed in-universe lines. */
export function quoteSource(q: Quote): string | null {
  return typeof q === "string" ? null : q.source;
}

// Narrow an unknown JSON value down to a Quote. Anything that is neither a
// string nor a well-formed {text, source} object is dropped rather than
// rendered as "[object Object]" on the Altar.
export function isQuote(v: unknown): v is Quote {
  if (typeof v === "string") return true;
  if (typeof v !== "object" || v === null) return false;
  const o = v as { text?: unknown; source?: unknown };
  return typeof o.text === "string" && typeof o.source === "string";
}
