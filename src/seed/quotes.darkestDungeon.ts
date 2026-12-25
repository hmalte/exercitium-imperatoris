// Darkest Dungeon narrator lines, curated for the two Altar mood pools.
//
// Source: the Ancestor's narration (Darkest Dungeon, Red Hook Studios).
// Note that the user asked for Darkest Dungeon 2 but supplied DD1 narration;
// these are the Ancestor, not the DD2 Academic.
//
// WHAT WAS CUT, and why, so the next edit does not re-add it:
//   - All ten hero-recruitment lines. They describe a character class
//     ("a sister of battle... pious and unrelenting"), which says nothing
//     to someone looking at a set count.
//   - Building upgrades, tutorial prompts, boss descriptions, trap and
//     torchlight and obstacle lines. Each is about a mechanic that has no
//     analogue here; a quote about a blocked tunnel on a bench day is noise.
//   - Hamlet backstory and anything naming swine, spores, bones or the
//     estate. A quote has to survive being read in a gym.
// A handful of building lines DID survive, because the Guild and Camp ones
// are about training and preparation and transfer exactly.
//
// TRANSCRIPTION: the supplied text came from a fan transcript and carried
// obvious slips -- "metal of heart" for mettle, "endure this lost" for loss,
// "Knowing hunger" for Gnawing, "Where for heroism" for Wherefore, "Injury
// and despondent" for despondency. Those are corrected below by inference
// from the sentence, NOT from the game script, which is not something this
// file can check. Anything still wrong is wrong in the same direction as the
// transcript.

export type SourcedQuote = {
  text: string;
  /** Rendered as a dimmer attribution line beneath the quote. */
  source: string;
};

const DD = "Darkest Dungeon";

/** Shown while the streak holds: discipline, endurance, work paying off. */
export const DD_ASCENDANT: SourcedQuote[] = [
  { text: "A strict regimen is paramount if one is to master the brutal arithmetic of combat.", source: DD },
  { text: "Every creature has a weakness — the wise hero trains for what he will face.", source: DD },
  { text: "In the end every plan relies upon a strong arm and tempered steel.", source: DD },
  { text: "Success depends on survival.", source: DD },
  { text: "A little hope, however desperate, is never without worth.", source: DD },
  { text: "This day… belongs to the light.", source: DD },
  { text: "Beacons in the darkness, stars in the emptiness of the void.", source: DD },
  { text: "Room by room, hall by hall, we reclaim what is ours.", source: DD },
  { text: "Driving out corruption is an endless battle, but one that must be fought.", source: DD },
  { text: "A moment of valour shines brightest against the backdrop of despair.", source: DD },
  { text: "Great heroes can be found even here — in the mud and rain.", source: DD },
  { text: "Mortality clarified in a single strike!", source: DD },
  { text: "How quickly the tide turns.", source: DD },
  { text: "This man understands that adversity and existence… are one and the same.", source: DD },
  { text: "A moment of respite, a chance to steel oneself against the coming horrors.", source: DD },
  { text: "Circle in the dark, the battle may yet be won.", source: DD },
  { text: "A spark without kindling is a goal without hope.", source: DD },
  { text: "Such a terrible assault cannot be left unanswered.", source: DD },
  { text: "Some may fall… but their knowledge lives on.", source: DD },
  { text: "And now the true test. Hold fast! Or expire.", source: DD },
  { text: "The frontline of this war is not in the dungeon, but rather inside the mind.", source: DD },
  { text: "I see something long absent in the sunken faces of passers-by — the glimmer of hope.", source: DD },
  // Two sentences, against the one-line house rule. Kept whole because the
  // payload is the second half and clipping a real quote to fit a style
  // guide is the one thing this whole change exists to stop.
  { text: "Alone in the woods or tunnels, survival is the same. Prepare, persist, and overcome.", source: DD },
];

/** Shown when the streak has lapsed: warning, decay, the cost of stopping. */
export const DD_MEMENTO: SourcedQuote[] = [
  { text: "Fear and frailty finally claim their due.", source: DD },
  { text: "Death waits… for the slightest lapse in concentration.", source: DD },
  { text: "This is no place for the weak or the foolhardy.", source: DD },
  { text: "More dust… more ashes… more disappointment.", source: DD },
  { text: "No force of will can overcome a failing body.", source: DD },
  { text: "The requirements of survival cannot be met on an empty stomach.", source: DD },
  { text: "Gnawing hunger sets in, turning the body against itself, weakening the mind…", source: DD },
  { text: "To fall for such a little thing — a bite of bread.", source: DD },
  { text: "Packs of steel and war, but nary a thought given to the plough.", source: DD },
  { text: "Another soul battered and broken, cast aside like a spent torch.", source: DD },
  { text: "Those without stomach for this place must move on.", source: DD },
  { text: "Send this one to journey elsewhere, for we have need of sterner stock.", source: DD },
  { text: "The human mind… fragile, like a robin's egg.", source: DD },
  { text: "The mind cannot hope to withstand such an assault.", source: DD },
  { text: "Even the aged oak will fall to the tempest's winds.", source: DD },
  { text: "There can be no hope in this hell… no hope at all.", source: DD },
  { text: "Self-preservation is paramount at any cost!", source: DD },
  { text: "Daze. Reeling. About to break…", source: DD },
  { text: "Another life wasted in the pursuit of glory and gold.", source: DD },
  { text: "Perched at the very precipice of oblivion.", source: DD },
  { text: "A hair's breadth from becoming unwound.", source: DD },
  { text: "As life ebbs, terrible vistas of emptiness reveal themselves.", source: DD },
  { text: "True desperation is known only when escape is impossible.", source: DD },
  { text: "Those who covet injury find it in no short supply.", source: DD },
  { text: "Frustration and fury! More destructive than a hundred cannons.", source: DD },
  { text: "And now… the darkness holds dominion — black as death.", source: DD },
  { text: "Darkness closes in, hunting the hearts of men.", source: DD },
  { text: "Injury and despondency set the stage for heroism… or cowardice.", source: DD },
  { text: "Wherefore heroism?", source: DD },
  // The beckoning-back end of the pool. Out of streak is where the app wants
  // the user to return, not only to be scolded, so the lapse pool carries
  // its own way out.
  { text: "A setback, but not the end of things!", source: DD },
  { text: "Wounds to be tended, lessons to be learned.", source: DD },
  { text: "Regroup! Reassemble! Evil is… timeless after all.", source: DD },
  { text: "Failure tests the mettle of heart, brain, and body.", source: DD },
  { text: "You will endure this loss and learn from it.", source: DD },
];
