// Seed quotes. Two pools, both drawn from published fiction rather than
// written for this plugin: pro-Emperor (rotated while in streak) and
// disavowal (rotated when out of streak).
//
// Written to `quotes/pro_emperor.json` and `quotes/disavowal.json` on first
// run. After that, edit the JSON freely in the vault — the plugin reads the
// user's copies, not this file.
//
// SOURCES
//   - Warhammer 40,000 "Thought for the Day" and related Imperial maxims,
//     as collected on Lexicanum. These are in-universe aphorisms with no
//     named speaker, which is why they carry no attribution here.
//   - Darkest Dungeon, the Ancestor's narration. Likewise unattributed:
//     the line is the voice, and a source line under a four-word aphorism
//     reads as a footnote on a joke.
//
// Deliberately NO attribution field. An earlier pass cited book and page for
// every Imperial line; that was dropped on request. A source is a person or
// it is nothing, and these have no person.
//
// SELECTION RULES, for future edits:
//   - It has to transfer. The Imperium has thousands of lines about guns,
//     tithes and heresy; the ones kept are about effort, repetition,
//     endurance, failure and excuse-making, because those are what the app
//     is actually about. "Big guns never tire" was cut for this reason.
//   - SHORT. The Altar renders these in a blockquote and a long line wraps
//     badly, so the cap is ~100 characters; the longest kept line is 82.
//     The old rule here was "one sentence each", which verbatim text cannot
//     honour — "Losses are acceptable. Failure is not." is two sentences and
//     eleven more like it are kept, because they are short and because
//     clipping a published line to satisfy a house rule is editing it.
//   - No in-universe proper nouns that need a glossary. Cut on these
//     grounds: lines turning on "the dungeon", "Farseer", or a specific
//     regiment.
//   - Near-duplicates get one survivor. The Imperium says "mercy is a sign
//     of weakness" three different ways; the pool keeps one.
//   - Disavowal is Nurgle-adjacent: warmth, comfort, rot, being loved
//     exactly as you are. The grimmest Imperial lines about sloth and
//     cowardice do that job straight, and the Ancestor's lines do it as
//     disappointment, which is worse.
//
// Quote text is verbatim. Whitespace was normalised and nothing else; if a
// line reads oddly, that is how it is published.

// 66 lines.
export const SEED_PRO_EMPEROR_QUOTES: string[] = [
  "A dedicated life may reach the end of infinity.",
  "Be Pure.",
  "Brave are they who know everything yet fear nothing.",
  "Courage comes from duty.",
  "Courage is the mastery of fear - not the absence of fear.",
  "Drink deep of victory and remember the fallen.",
  "Even a man who has nothing can still offer his life.",
  "Faith is stronger than Adamantium.",
  "Faith without deeds is worthless.",
  "Hard work conquers everything.",
  "Honour is what a pure mind knows about itself.",
  "In courage we have no equals.",
  "In the darkest of moments, the Emperor’s light shines brightest.",
  "Know No Fear.",
  "Knowledge is half the battle.",
  "Know your destination before you set out",
  "Know your duty!",
  "Labour long in his sight.",
  "Look to your wargear!",
  "Losses are acceptable. Failure is not.",
  "My armour is contempt.",
  "Nothing of value was earned without pain.",
  "Only in death does duty end.",
  "On the battlefield, valour is the lifeblood of victory.",
  "Over the faithful, fear has no dominion",
  "Perseverance and silence are the highest virtues",
  "Power resides in the will of the Righteous",
  "Prayer cleanses the soul, but pain cleanses the body",
  "Pure in body, pure in heart",
  "Reach out to embrace the glories that will come",
  "Rejoice in service!",
  "Seek honour as you act, and you will know no fear.",
  "Success is commemorated. Failure merely remembered.",
  "The industrious may escape death.",
  "The path of righteousness leads to the palace of wisdom",
  "The same hammer that shatters the glass, forges the steel.",
  "There is no cowardice in faith",
  "There is no fear in conviction",
  "There is no greater glory than a lifetime of dutiful service",
  "There is no salvation without suffering.",
  "There is no substitute for zeal",
  "There is purity of purpose in the faith of the just",
  "Those who act in honour cannot fail.",
  "True happiness stems only from duty",
  "Victory needs no explanation, defeat allows none.",
  "We are all a weapon in the hands of the Emperor.",
  "Will is not enough. Act!",
  "Words do not win wars. Deeds do.",
  "Work earns salvation",
  "Your honour is your life. Let none dispute it.",
  "A strict regimen is paramount if one is to master the brutal arithmetic of combat.",
  "Every creature has a weakness — the wise hero trains for what he will face.",
  "In the end every plan relies upon a strong arm and tempered steel.",
  "Success depends on survival.",
  "A little hope, however desperate, is never without worth.",
  "This day… belongs to the light.",
  "Beacons in the darkness, stars in the emptiness of the void.",
  "Room by room, hall by hall, we reclaim what is ours.",
  "Driving out corruption is an endless battle, but one that must be fought.",
  "A moment of valour shines brightest against the backdrop of despair.",
  "Great heroes can be found even here — in the mud and rain.",
  "Mortality clarified in a single strike!",
  "How quickly the tide turns.",
  "This man understands that adversity and existence… are one and the same.",
  "A moment of respite, a chance to steel oneself against the coming horrors.",
  "And now the true test. Hold fast! Or expire.",
];

// 73 lines.
export const SEED_DISAVOWAL_QUOTES: string[] = [
  "A coward’s only reward is to live in fear another day.",
  "A moment of laxity spawns a lifetime of heresy.",
  "Appeasement is a curse.",
  "By the manner of our death are we judged.",
  "Call no man happy until he is dead.",
  "Cease purpose and die.",
  "Dark dreams lie upon the heart.",
  "Do Not Wait for Death.",
  "Doubt forms the path to damnation.",
  "Doubt is a sign of weakness.",
  "Every lone spirit doubts his strength.",
  "Excuses are the refuge of the weak.",
  "Fear denies faith.",
  "Foolish are those who fear nothing, yet claim to know everything.",
  "Happiness is a delusion of the weak.",
  "Heresy grows from idleness.",
  "Hope is the beginning of unhappiness.",
  "Hope is the first step on the road to disappointment.",
  "It is better for a man to be afraid than happy.",
  "Leniency is a sign of weakness!",
  "Life is a prison, death a release",
  "Obedience is not enough.",
  "Pain is an illusion caused by fear",
  "Pain is an illusion of the senses, despair is an illusion of the mind.",
  "Sins hidden in the heart turn all into decay.",
  "Sorrow awaits the foolhardy",
  "The burden of failure is the most terrible punishment of all",
  "The fear of death is more to be dreaded than death itself",
  "The flesh is weak. The weak shall perish.",
  "The greatest man is but a ripple on the surface of space",
  "The only crime is cowardice.",
  "The truly wise are always afraid",
  "The truth is terrible to bear.",
  "The wage of negligence is utter destruction.",
  "There are no answers. Only Death.",
  "There is nothing to fear but failure",
  "Timidity begets Indecision; Indecision begets Treachery",
  "To admit defeat is to blaspheme against the Emperor",
  "To die without purpose is not a service.",
  "To fail in the service of the Emperor is the greatest of sins.",
  "Wisdom is the beginning of fear.",
  "Fear and frailty finally claim their due.",
  "Death waits… for the slightest lapse in concentration.",
  "This is no place for the weak or the foolhardy.",
  "More dust… more ashes… more disappointment.",
  "No force of will can overcome a failing body.",
  "The requirements of survival cannot be met on an empty stomach.",
  "Gnawing hunger sets in, turning the body against itself, weakening the mind…",
  "To fall for such a little thing — a bite of bread.",
  "Another soul battered and broken, cast aside like a spent torch.",
  "Those without stomach for this place must move on.",
  "The human mind… fragile, like a robin's egg.",
  "The mind cannot hope to withstand such an assault.",
  "Even the aged oak will fall to the tempest's winds.",
  "There can be no hope in this hell… no hope at all.",
  "Self-preservation is paramount at any cost!",
  "Daze. Reeling. About to break…",
  "Another life wasted in the pursuit of glory and gold.",
  "Perched at the very precipice of oblivion.",
  "A hair's breadth from becoming unwound.",
  "As life ebbs, terrible vistas of emptiness reveal themselves.",
  "True desperation is known only when escape is impossible.",
  "Those who covet injury find it in no short supply.",
  "Frustration and fury! More destructive than a hundred cannons.",
  "And now… the darkness holds dominion — black as death.",
  "Darkness closes in, hunting the hearts of men.",
  "Injury and despondency set the stage for heroism… or cowardice.",
  "Wherefore heroism?",
  "A setback, but not the end of things!",
  "Wounds to be tended, lessons to be learned.",
  "Regroup! Reassemble! Evil is… timeless after all.",
  "Failure tests the mettle of heart, brain, and body.",
  "You will endure this loss and learn from it.",
];
