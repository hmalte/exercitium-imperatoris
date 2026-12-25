// Seed companion quotes — the Rogue Trader / Dark Heresy retinue's reactions
// to specific workout milestones. Each key corresponds to one achievement
// trigger in `src/domain/achievements.ts`; the pool under the key is picked
// from at random when the trigger fires.
//
// Shape differs from pro_emperor.json / disavowal.json: those are flat string
// arrays, these are {text, character} objects so the achievement card can
// attribute the line to a named companion. Written to
// `quotes/companion.json` on first install; after that, edit the JSON freely
// in the vault — the plugin reads the user's copy, not this file.
//
// Every line here is a verbatim Rogue Trader barks transcription, mapped from
// the in-game reaction category whose MOOD matches the trigger:
//   workout_complete    <- CHECKSUCCESSFUL  (a thing was done, competently)
//   ten_sets_muscle     <- CRITICALHIT      (one target, hit very hard)
//   fifteen_sets_muscle <- ENEMYMASSDEATH   (the same, escalated)
//   five_cardio_month   <- MOVEINEXPLORATION(walking, travelling, marching)
//   three_session_week  <- BEINGHEALED      (gratitude for what you did)
//   five_session_week   <- WINSPACECOMBAT   (an outright victory)
//   rare_companion      <- WINSPACECOMBAT   (one reserved line per voice)
//
// Non-verbal grunt categories and bracketed stage directions are excluded.
// All thirteen companions are represented. Trazyn is gone: he has no voice
// set in the game, so every line of his would have had to be invented, which
// is the thing this pass removes. Three of the thirteen voice tabs label their
// rows with guessed designations rather than real filenames, which is why the
// category parser accepts both forms.
// Cut by hand from the raw categories: enemy-directed taunts that need a
// target in the room, order acknowledgements ("Whatever you wish."),
// pointing-at-scenery lines, anything turning on ship or plot nouns, and
// near-duplicates of a line already kept.
//
// Also cut: lines whose transcription is visibly wrong ("Fear preceeds me.",
// "Looking for a hidden cash?"). These are spoken lines, so there is no
// canonical spelling to restore and no way to verify a correction from the
// sheet alone — silently fixing them would be writing them. Cut is honest;
// corrected is invented.

export type CompanionQuote = {
  text: string;
  character: string;
};

export type CompanionQuotes = {
  /** Five distinct exercises in a single session. */
  workout_complete: CompanionQuote[];
  /** Ten effective sets attributed to one muscle group in a single session. */
  ten_sets_muscle: CompanionQuote[];
  /** Fifteen effective sets attributed to one muscle group in a single session. */
  fifteen_sets_muscle: CompanionQuote[];
  /** Five separate cardio days inside a rolling 31-day window. A steady
   *  monthly habit rather than a heroic week — pitched warmly, not loudly. */
  five_cardio_month: CompanionQuote[];
  /** Rare weekly award — total effective sets across the last 7 days cross
   *  the 69-set threshold for the first time in this rolling window. One
   *  quote per companion; the card picks one at random so the user eventually
   *  hears from everyone. */
  rare_companion: CompanionQuote[];
  /** The plan's weekly success condition — a third session inside a rolling
   *  7-day window, i.e. one full turn of the push/pull/legs rotation. Warm
   *  and approving; this is the expected outcome of a good week, not a feat. */
  three_session_week: CompanionQuote[];
  /** The stretch condition — a fifth session in the same window. Pitched
   *  markedly higher than the three-session pool: these lines are meant to
   *  land as an event. */
  five_session_week: CompanionQuote[];
};

export const SEED_COMPANION_QUOTES: CompanionQuotes = {
  workout_complete: [
    { text: "An expected result.", character: "Abelard" },
    { text: "Compared to naval service, that was barely a challenge.", character: "Abelard" },
    { text: "Nothing's impossible for this old officer.", character: "Abelard" },
    { text: "Experience - nothing matters more.", character: "Abelard" },
    { text: "Never doubt me.", character: "Argenta" },
    { text: "I better myself through my service.", character: "Argenta" },
    { text: "Duty prevails.", character: "Argenta" },
    { text: "The Emperor favors me today.", character: "Argenta" },
    { text: "I... I did it?", character: "Cassia" },
    { text: "I've read about this!", character: "Cassia" },
    { text: "As it should be.", character: "Cassia" },
    { text: "My house would be proud of me.", character: "Cassia" },
    { text: "The Machine God was benevolent to me.", character: "Eogunn" },
    { text: "Wisdom is a catalyst for knowledge. I possess both.", character: "Eogunn" },
    { text: "Trivial. As I prognosticated.", character: "Eogunn" },
    { text: "Easily done.", character: "Heinrix" },
    { text: "That was a problem for you?", character: "Heinrix" },
    { text: "The Inquisition taught me many things.", character: "Heinrix" },
    { text: "Hm! The premonition runs true!", character: "Idira" },
    { text: "That wasn't so difficult.", character: "Idira" },
    { text: "The whispers told me how.", character: "Idira" },
    { text: "One and it's done!", character: "Jae" },
    { text: "Aaaand, done!", character: "Jae" },
    { text: "My pleasure.", character: "Jae" },
    { text: "A job for me!", character: "Jae" },
    { text: "Just as I was taught.", character: "Kibellah" },
    { text: "Just as He ordained.", character: "Kibellah" },
    { text: "I do what I must.", character: "Kibellah" },
    { text: "You can't do anything without me.", character: "Marazhai" },
    { text: "You belittle me with this.", character: "Marazhai" },
    { text: "Triumph is my birthright.", character: "Marazhai" },
    { text: "You delegate this menial task to me?", character: "Marazhai" },
    { text: "Operation successful.", character: "Pasqal" },
    { text: "My success is an irrefutable certainty.", character: "Pasqal" },
    { text: "This Explorator is blessed with multifunctionality.", character: "Pasqal" },
    { text: "The Machine God grants me insight.", character: "Pasqal" },
    { text: "Not a problem for a proctor.", character: "Solomorne" },
    { text: "Check - done.", character: "Solomorne" },
    { text: "Easy.", character: "Solomorne" },
    { text: "A Space Wolf never fails in their duty!", character: "Ulfar" },
    { text: "Both strong and wise is Ulfar!", character: "Ulfar" },
    { text: "Centuries of service and practice!", character: "Ulfar" },
    { text: "Was this supposed to be a challenge?", character: "Ulfar" },
    { text: "Too hard for a simple mon-keigh?", character: "Yrliet" },
    { text: "I have learned much in my exile.", character: "Yrliet" },
    { text: "My success was inevitable.", character: "Yrliet" },
    { text: "A trivial task.", character: "Yrliet" },
  ],
  ten_sets_muscle: [
    { text: "Gray hair - sure hand!", character: "Abelard" },
    { text: "Target well-struck!", character: "Abelard" },
    { text: "An exemplary strike!", character: "Abelard" },
    { text: "For you, my Emperor!", character: "Argenta" },
    { text: "This why I was chosen!", character: "Argenta" },
    { text: "I see you gasping in crimson!", character: "Cassia" },
    { text: "Now you avert your eyes!", character: "Cassia" },
    { text: "Know your place.", character: "Cassia" },
    { text: "The Omnissiah can unmake both flesh and machine!", character: "Eogunn" },
    { text: "The Motive Force has guided my hand!", character: "Eogunn" },
    { text: "The Inquisition sends their regards!", character: "Heinrix" },
    { text: "Nothing stands against me!", character: "Heinrix" },
    { text: "Holy Terra, smite your enemies!", character: "Heinrix" },
    { text: "Ha! Anyone see that?", character: "Idira" },
    { text: "Just as I foretold!", character: "Idira" },
    { text: "Never cross a Kasballican.", character: "Jae" },
    { text: "Whoa! I want a medal for that one.", character: "Jae" },
    { text: "Jae Heydari - remember the name.", character: "Jae" },
    { text: "A euphoria of anguish!", character: "Marazhai" },
    { text: "Vulnerability analysis successful.", character: "Pasqal" },
    { text: "I venerate you, machine spirit!", character: "Pasqal" },
    { text: "Combat is an equation. Your life is a negligible variable.", character: "Pasqal" },
    { text: "The arbitrator judges.", character: "Solomorne" },
    { text: "I've become the Allfather's worthy instrument!", character: "Ulfar" },
    { text: "My hand is thunder! My strike is ruin!", character: "Ulfar" },
    { text: "No weakness is hidden from my sight!", character: "Yrliet" },
    { text: "Fortune favors the swift!", character: "Yrliet" },
    { text: "Ancestors, guide me!", character: "Yrliet" },
  ],
  fifteen_sets_muscle: [
    { text: "Dominance achieved!", character: "Abelard" },
    { text: "Like the aftermath of an orbital strike!", character: "Abelard" },
    { text: "The more the better!", character: "Abelard" },
    { text: "I am the tempest!", character: "Argenta" },
    { text: "The impure cannot escape their fate!", character: "Argenta" },
    { text: "Cleanse and purify!", character: "Argenta" },
    { text: "Witness the fury of House Orsellio!", character: "Cassia" },
    { text: "Now you're clad in scarlet!", character: "Cassia" },
    { text: "Face the navigator's might!", character: "Cassia" },
    { text: "Rite of vivisection deemed completed.", character: "Eogunn" },
    { text: "For the Throne guides my hand!", character: "Heinrix" },
    { text: "Inelegant, yet effective!", character: "Heinrix" },
    { text: "Let them fear!", character: "Heinrix" },
    { text: "Fear me!", character: "Idira" },
    { text: "Their voices will join my whispering choir!", character: "Idira" },
    { text: "This is why you need me!", character: "Jae" },
    { text: "One foe or a hundred - I will kill them all!", character: "Kibellah" },
    { text: "A tribute to the Undying Emperor!", character: "Kibellah" },
    { text: "Let Thy blade be drenched in blood, and Thy blessing flow through my veins!", character: "Kibellah" },
    { text: "Hha... Exhilarating!", character: "Marazhai" },
    { text: "Hha... What a sinister spectacle!", character: "Marazhai" },
    { text: "This is not a battle, but an execution.", character: "Pasqal" },
    { text: "I will enshrine the memory of this righteous moment.", character: "Pasqal" },
    { text: "Right to post-mortem servitorisation - denied.", character: "Pasqal" },
    { text: "No mercy!", character: "Solomorne" },
    { text: "The hand of punishment takes its due!", character: "Solomorne" },
    { text: "The Wolf of the Red Moon will feast!", character: "Ulfar" },
    { text: "The universe takes the lives it gave!", character: "Yrliet" },
    { text: "Inferior vermin!", character: "Yrliet" },
    { text: "Isha will cry no tears for you!", character: "Yrliet" },
  ],
  five_cardio_month: [
    { text: "The sooner we start...", character: "Abelard" },
    { text: "Marching on.", character: "Abelard" },
    { text: "Ugh... This master-crafted patellar augment is not fit for a servitor.", character: "Abelard" },
    { text: "A nice little stroll.", character: "Abelard" },
    { text: "Light of Terra, guide our way.", character: "Abelard" },
    { text: "Onward.", character: "Argenta" },
    { text: "Blessed be the road that we take.", character: "Argenta" },
    { text: "What deeds await us?", character: "Argenta" },
    { text: "Let's proceed.", character: "Argenta" },
    { text: "The light of Terra shines for us.", character: "Argenta" },
    { text: "Carry the Emperor's will as your torch.", character: "Argenta" },
    { text: "I will chart a course for you.", character: "Cassia" },
    { text: "The world is full of colors I've never seen before!", character: "Cassia" },
    { text: "How can one find the right way without His light?", character: "Cassia" },
    { text: "I've never wandered so much before!", character: "Cassia" },
    { text: "It is my destiny to traverse the unknown!", character: "Cassia" },
    { text: "Diverting Motive Force to anti-grav generators.", character: "Eogunn" },
    { text: "Fascinating! Let's take a look.", character: "Eogunn" },
    { text: "The Omnissiah guides me!", character: "Eogunn" },
    { text: "Anything to advance the Quest for Knowledge.", character: "Eogunn" },
    { text: "We have no time to lose!", character: "Heinrix" },
    { text: "My mind is focused.", character: "Heinrix" },
    { text: "Tread carefully, Rogue Trader.", character: "Heinrix" },
    { text: "I'll take it from here.", character: "Heinrix" },
    { text: "I go where whispers lead.", character: "Idira" },
    { text: "The future is never certain.", character: "Idira" },
    { text: "I love to lead!", character: "Jae" },
    { text: "Where's the profit in this?", character: "Jae" },
    { text: "Every day - a new opportunity!", character: "Jae" },
    { text: "Another step. Another thread.", character: "Kibellah" },
    { text: "Death walks with me.", character: "Kibellah" },
    { text: "Follow my steps.", character: "Kibellah" },
    { text: "My visions showed this path. And many others.", character: "Kibellah" },
    { text: "No sleep, no rest. Only duty, only death.", character: "Kibellah" },
    { text: "There's prey to stalk.", character: "Marazhai" },
    { text: "I hate this tiresome lull!", character: "Marazhai" },
    { text: "Keep up! Or be left behind.", character: "Marazhai" },
    { text: "Calculating optimal route.", character: "Pasqal" },
    { text: "Locomotives are fully operational.", character: "Pasqal" },
    { text: "Litany of reconnaissance recited.", character: "Pasqal" },
    { text: "Activating Motive Force reserves.", character: "Pasqal" },
    { text: "Looking for possible threats.", character: "Solomorne" },
    { text: "I'm on lookout.", character: "Solomorne" },
    { text: "I'll check the perimeter.", character: "Solomorne" },
    { text: "I'm on my way.", character: "Solomorne" },
    { text: "The Lex prevails.", character: "Solomorne" },
    { text: "Sweeping the area.", character: "Solomorne" },
    { text: "Moving out.", character: "Solomorne" },
    { text: "Heavy is the gait of the Wolf.", character: "Ulfar" },
    { text: "I come.", character: "Ulfar" },
    { text: "What lies ahead? An enemy, I hope?", character: "Ulfar" },
    { text: "I forge a path through the sagas.", character: "Ulfar" },
    { text: "I'm on the hunt.", character: "Ulfar" },
    { text: "Corruption will melt before my wrath.", character: "Ulfar" },
    { text: "I follow my own path.", character: "Yrliet" },
    { text: "Choose your own path.", character: "Yrliet" },
    { text: "I have travelled far darker paths.", character: "Yrliet" },
    { text: "I walk the path less travelled.", character: "Yrliet" },
  ],
  rare_companion: [
    { text: "All clear. Congratulations, Lord Captain!", character: "Abelard" },
    { text: "The Emperor blessed us with victory this day!", character: "Argenta" },
    { text: "Another victory of two great dynasties, Lord Captain!", character: "Cassia" },
    { text: "Blessed be the Omnissiah and His guidance!", character: "Eogunn" },
    { text: "A commendable victory, Rogue Trader!", character: "Heinrix" },
    { text: "My premonitions never fail me!", character: "Idira" },
    { text: "I knew you were a great Lord Captain, shereen!", character: "Jae" },
    { text: "His Tarot foretold this outcome!", character: "Kibellah" },
    { text: "Our foes were no match for us!", character: "Marazhai" },
    { text: "The effectiveness of the crew has been recognized as... adequate.", character: "Pasqal" },
    { text: "I'll enjoy the writing of this report.", character: "Solomorne" },
    { text: "I've seen many a glorious victory like this one. And I will see many more!", character: "Ulfar" },
    { text: "I am amazed that we prevailed!", character: "Yrliet" },
  ],
  three_session_week: [
    { text: "Hha... The healing is much appreciated.", character: "Abelard" },
    { text: "Ugh! Field medicine at its finest!", character: "Abelard" },
    { text: "Ministration is a holy task.", character: "Argenta" },
    { text: "Injuries will not slow me.", character: "Argenta" },
    { text: "Blessed be the hand of the healer!", character: "Argenta" },
    { text: "I'm... grateful.", character: "Cassia" },
    { text: "House Orsellio thanks you.", character: "Cassia" },
    { text: "Ah... I can see bright colors again!", character: "Cassia" },
    { text: "Vital functions restored.", character: "Eogunn" },
    { text: "The Motive Force has invigorated me!", character: "Eogunn" },
    { text: "My flesh and holy machinery function as one again!", character: "Eogunn" },
    { text: "Your assistance is much appreciated.", character: "Heinrix" },
    { text: "You have my thanks.", character: "Heinrix" },
    { text: "I needed that.", character: "Heinrix" },
    { text: "Phew. Thank you.", character: "Idira" },
    { text: "I owe you one.", character: "Idira" },
    { text: "Phew... Just in time!", character: "Idira" },
    { text: "Guess I'm still alive!", character: "Jae" },
    { text: "Gh... Thank you, shereen.", character: "Jae" },
    { text: "I owe you a debt.", character: "Jae" },
    { text: "Though I give Thee my blood and my pain, Thou has ordained that I shall live.", character: "Kibellah" },
    { text: "Took you long enough!", character: "Marazhai" },
    { text: "Better than nothing.", character: "Marazhai" },
    { text: "Integrity factor increased.", character: "Pasqal" },
    { text: "We function as one.", character: "Pasqal" },
    { text: "My frail organics required it.", character: "Pasqal" },
    { text: "Just in time.", character: "Solomorne" },
    { text: "Stitching me up? Thanks.", character: "Solomorne" },
    { text: "Ready to get back to duty.", character: "Solomorne" },
    { text: "Agh... No medicae needed. Just give me some mjod.", character: "Ulfar" },
    { text: "A wound?.. I didn't notice.", character: "Ulfar" },
    { text: "I'll survive. I always survive...", character: "Ulfar" },
    { text: "You have offered me another chance.", character: "Yrliet" },
    { text: "I must... thank you.", character: "Yrliet" },
    { text: "Your technology is limited, but I am grateful.", character: "Yrliet" },
  ],
  five_session_week: [
    { text: "I have missed this feeling!", character: "Abelard" },
    { text: "Another victory for the von Valancius dynasty!", character: "Abelard" },
    { text: "A worthy deed!", character: "Argenta" },
    { text: "Blessed are the faithful!", character: "Argenta" },
    { text: "No one can outmaneuver House Orsellio.", character: "Cassia" },
    { text: "They pale before our mastery of the void.", character: "Cassia" },
    { text: "Duty and vigilance always prevail.", character: "Heinrix" },
    { text: "The Emperor commands - we act.", character: "Heinrix" },
    { text: "Got them!", character: "Idira" },
    { text: "Bloody Throne, we did it!", character: "Jae" },
    { text: "Blessed be the righteous fury of the Exalted One!", character: "Jae" },
    { text: "They fear the darkness!", character: "Kibellah" },
    { text: "They were destined for defeat - and death.", character: "Kibellah" },
    { text: "Our technological superiority was obvious.", character: "Pasqal" },
    { text: "Victory is ours.", character: "Pasqal" },
    { text: "Exemplary elimination, Rogue Trader.", character: "Solomorne" },
    { text: "Let us celebrate this victory with a great feast!", character: "Ulfar" },
    { text: "A barbaric display! I'm surprised we survived.", character: "Yrliet" },
    { text: "An unsophisticated victory.", character: "Yrliet" },
  ],
};
