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
// Trazyn is gone: he has no voice set in the game, so every line of his
// would have had to be invented, which is the thing this pass removes.
// Cut by hand from the raw categories: enemy-directed taunts that need a
// target in the room, order acknowledgements ("Whatever you wish."),
// pointing-at-scenery lines, and anything turning on ship or plot nouns.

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
    { text: "Easily done.", character: "Heinrix" },
    { text: "That was a problem for you?", character: "Heinrix" },
    { text: "The Inquisition taught me many things.", character: "Heinrix" },
    { text: "Operation successful.", character: "Pasqal" },
    { text: "My success is an irrefutable certainty.", character: "Pasqal" },
    { text: "This Explorator is blessed with multifunctionality.", character: "Pasqal" },
    { text: "The Machine God grants me insight.", character: "Pasqal" },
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
    { text: "The Inquisition sends their regards!", character: "Heinrix" },
    { text: "Nothing stands against me!", character: "Heinrix" },
    { text: "Holy Terra, smite your enemies!", character: "Heinrix" },
    { text: "Vulnerability analysis successful.", character: "Pasqal" },
    { text: "I venerate you, machine spirit!", character: "Pasqal" },
    { text: "Combat is an equation. Your life is a negligible variable.", character: "Pasqal" },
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
    { text: "For the Throne guides my hand!", character: "Heinrix" },
    { text: "Inelegant, yet effective!", character: "Heinrix" },
    { text: "Let them fear!", character: "Heinrix" },
    { text: "This is not a battle, but an execution.", character: "Pasqal" },
    { text: "I will enshrine the memory of this righteous moment.", character: "Pasqal" },
    { text: "Right to post-mortem servitorisation - denied.", character: "Pasqal" },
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
    { text: "We have no time to lose!", character: "Heinrix" },
    { text: "My mind is focused.", character: "Heinrix" },
    { text: "Tread carefully, Rogue Trader.", character: "Heinrix" },
    { text: "Calculating optimal route.", character: "Pasqal" },
    { text: "Locomotives are fully operational.", character: "Pasqal" },
    { text: "Litany of reconnaissance recited.", character: "Pasqal" },
    { text: "Activating Motive Force reserves.", character: "Pasqal" },
    { text: "I follow my own path.", character: "Yrliet" },
    { text: "Choose your own path.", character: "Yrliet" },
    { text: "I have travelled far darker paths.", character: "Yrliet" },
    { text: "I walk the path less travelled.", character: "Yrliet" },
  ],
  rare_companion: [
    { text: "All clear. Congratulations, Lord Captain!", character: "Abelard" },
    { text: "The Emperor blessed us with victory this day!", character: "Argenta" },
    { text: "Another victory of two great dynasties, Lord Captain!", character: "Cassia" },
    { text: "A commendable victory, Rogue Trader!", character: "Heinrix" },
    { text: "The effectiveness of the crew has been recognized as... adequate.", character: "Pasqal" },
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
    { text: "Your assistance is much appreciated.", character: "Heinrix" },
    { text: "You have my thanks.", character: "Heinrix" },
    { text: "I needed that.", character: "Heinrix" },
    { text: "Integrity factor increased.", character: "Pasqal" },
    { text: "We function as one.", character: "Pasqal" },
    { text: "My frail organics required it.", character: "Pasqal" },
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
    { text: "Our technological superiority was obvious.", character: "Pasqal" },
    { text: "Victory is ours.", character: "Pasqal" },
    { text: "A barbaric display! I'm surprised we survived.", character: "Yrliet" },
    { text: "An unsophisticated victory.", character: "Yrliet" },
  ],
};
