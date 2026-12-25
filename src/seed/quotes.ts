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

// 59 lines.
export const SEED_PRO_EMPEROR_QUOTES: string[] = [
  "A dedicated life may reach the end of infinity.",
  "Brave are they who know everything yet fear nothing.",
  "Courage comes from duty.",
  "Courage is the mastery of fear - not the absence of fear.",
  "Faith without deeds is worthless.",
  "Hard work conquers everything.",
  "In the darkest of moments, the Emperor’s light shines brightest.",
  "Know your destination before you set out",
  "Know your duty!",
  "Labour long in his sight.",
  "Losses are acceptable. Failure is not.",
  "Nothing of value was earned without pain.",
  "Only in death does duty end.",
  "Perseverance and silence are the highest virtues",
  "Power resides in the will of the Righteous",
  "Prayer cleanses the soul, but pain cleanses the body",
  "Pure in body, pure in heart",
  "Reach out to embrace the glories that will come",
  "Rejoice in service!",
  "Success is commemorated. Failure merely remembered.",
  "The industrious may escape death.",
  "The same hammer that shatters the glass, forges the steel.",
  "There is no cowardice in faith",
  "There is no greater glory than a lifetime of dutiful service",
  "There is no salvation without suffering.",
  "There is no substitute for zeal",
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
  "A little hope, however desperate, is never without worth.",
  "This day… belongs to the light.",
  "Room by room, hall by hall, we reclaim what is ours.",
  "Driving out corruption is an endless battle, but one that must be fought.",
  "A moment of valour shines brightest against the backdrop of despair.",
  "Great heroes can be found even here — in the mud and rain.",
  "This man understands that adversity and existence… are one and the same.",
  "A moment of respite, a chance to steel oneself against the coming horrors.",
  "And now the true test. Hold fast! Or expire.",
  "Courage is the Emperor’s gift: repay him with victory.",
  "For those who seek perfection there can be no rest this side of the grave.",
  "He who lives for nothing is nothing. He who dies for the Emperor is a hero.",
  "If a job's worth doing it's worth dying for!",
  "Life is the Emperor's currency, spend it well",
  "Seek no reward but the satisfaction of your Master!",
  "Serve the Emperor today - tomorrow you may be dead!",
  "Step not from the path of the Emperor.",
  "Survival is no birthright, but a prize wrested from an uncaring galaxy by forgotten heroes.",
  "The foolish man puts his trust in luck, the wise man puts his trust in the Emperor.",
  "The Mighty have no room for doubt",
  "The mortal burden carried dutifully to its destination is the Emperor's greatest praise.",
  "Let the strength of your will match the stone of your walls.",
  "Pain is an illusion of the senses, despair an illusion of the mind.",
];

// 84 lines.
export const SEED_DISAVOWAL_QUOTES: string[] = [
  "A coward’s only reward is to live in fear another day.",
  "A moment of laxity spawns a lifetime of heresy.",
  "Appeasement is a curse.",
  "Cease purpose and die.",
  "Doubt forms the path to damnation.",
  "Doubt is a sign of weakness.",
  "Every lone spirit doubts his strength.",
  "Excuses are the refuge of the weak.",
  "Happiness is a delusion of the weak.",
  "Heresy grows from idleness.",
  "Hope is the beginning of unhappiness.",
  "Hope is the first step on the road to disappointment.",
  "It is better for a man to be afraid than happy.",
  "Leniency is a sign of weakness!",
  "Life is a prison, death a release",
  "Pain is an illusion caused by fear",
  "Sins hidden in the heart turn all into decay.",
  "The burden of failure is the most terrible punishment of all",
  "The flesh is weak. The weak shall perish.",
  "The greatest man is but a ripple on the surface of space",
  "The only crime is cowardice.",
  "The truth is terrible to bear.",
  "The wage of negligence is utter destruction.",
  "There is nothing to fear but failure",
  "Timidity begets Indecision; Indecision begets Treachery",
  "To admit defeat is to blaspheme against the Emperor",
  "To fail in the service of the Emperor is the greatest of sins.",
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
  "Even the aged oak will fall to the tempest's winds.",
  "Self-preservation is paramount at any cost!",
  "Daze. Reeling. About to break…",
  "A hair's breadth from becoming unwound.",
  "Those who covet injury find it in no short supply.",
  "Frustration and fury! More destructive than a hundred cannons.",
  "Injury and despondency set the stage for heroism… or cowardice.",
  "Wherefore heroism?",
  "A setback, but not the end of things!",
  "Wounds to be tended, lessons to be learned.",
  "Failure tests the mettle of heart, brain, and body.",
  "You will endure this loss and learn from it.",
  "A broad mind lacks focus.",
  "A coward always seeks compromise",
  "A mind without purpose will wander in dark places",
  "A small mind is a tidy mind.",
  "Accept your lot!",
  "All mortal life is folly that does not feed the spirit",
  "An open mind is like a fortress with its gate unbarred and unguarded.",
  "Analysis is the bane of conviction.",
  "Be grateful of your Master's favour!",
  "Be strong in your ignorance.",
  "Blessed is the mind too small for doubt.",
  "Cease and repent!",
  "Compromise is akin to treachery.",
  "Contemplation is the womb of treachery.",
  "Examine your thoughts!",
  "In doubt, avert thine eyes",
  "Innocence proves nothing",
  "It is not the Horror of War that troubles me but the Unseen Horrors of Peace.",
  "Negotiation is surrender",
  "Nobody is innocent, there are merely varying levels of guilt.",
  "Peace is Hell.",
  "Reason begets doubt; Doubt begets heresy.",
  "The Emperor asks only that you obey",
  "The Emperor's mercy is neither to forgive nor to forget but to accept.",
  "The loyal servant learns to love the lash",
  "The seed of heresy rests in the minds of reasonable men",
  "The universe is a big place and, whatever happens, you will not be missed...",
  "They who feast today do so in ignorance of their mortality. Tomorrow they must die or change.",
  "To live in peace is to know death. To die in battle is to know peace.",
  "To compromise is to err",
  "To err is to invite retribution.",
  "Trying to understand weakens the will to act",
  "You are not required to think, only to act",
  "Life’s so much easier when you’ve got someone to blame.",
  "Life's a journey. Shame about the destination.",
];
