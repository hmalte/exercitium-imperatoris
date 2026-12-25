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
//   workout_complete    <- CHECKSUCCESSFUL (a thing was done, competently)
//   ten_sets_muscle     <- PAIN            (defiance under strain)
//   fifteen_sets_muscle <- LOWHEALTH       (spent, and still standing)
//   five_cardio_month   <- MOVEINEXPLORATION (walking, marching, going on)
//   three_session_week  <- BEINGHEALED     (gratitude for what you did)
//   five_session_week   <- WINSPACECOMBAT  (an outright victory)
//   rare_companion      <- WINSPACECOMBAT  (one reserved line per voice)
//
// The volume triggers used to draw on CRITICALHIT and ENEMYMASSDEATH. That was
// wrong and it is the main thing this revision fixes. Those are kill barks:
// most of them name a victim ("I see you gasping in crimson!", "Right to
// post-mortem servitorisation - denied"), and over ten sets of lateral raises
// they are nonsense. PAIN and LOWHEALTH are what a hard volume day actually
// feels like, and they read correctly with no victim in the room: "Pain...
// cleanses the body!", "Hydraulics... are... failing.", "Not enough!",
// "Try harder!".
//
// THE TEST EVERY LINE MUST PASS: read it as the companion speaking to you, in
// the moment the achievement fires. If it only parses with a gun in their hand
// or an enemy in front of them, it is cut. This removed roughly a third of the
// pool, including every line that explains HOW via an in-game faculty
// (prescience, the Machine God's insight) rather than reacting to the work.
//
// Twelve companions. Eogunn is gone: his barks are almost all Mechanicus
// machine-maintenance flavour, and lines like "Diverting Motive Force to
// anti-grav generators" describe servicing a vehicle, not finishing a
// workout. Trazyn is gone too, for the opposite reason - he has no voice set
// in the game, so every line of his would have had to be invented.
//
// Three of the thirteen voice tabs label their rows with guessed designations
// rather than real filenames, which is why the category parser accepts both
// forms.
//
// Also cut: anything turning on ship or plot nouns, pointing-at-scenery lines,
// near-duplicates of a line already kept, and lines whose transcription is
// visibly wrong ("Fear preceeds me."). Those are spoken lines, so there is no
// canonical spelling to restore and no way to verify a correction from the
// sheet alone. Cut is honest; corrected is invented.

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
    { text: "Hm! The premonition runs true!", character: "Idira" },
    { text: "That wasn't so difficult.", character: "Idira" },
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
    { text: "Not a problem for a proctor.", character: "Solomorne" },
    { text: "Check - done.", character: "Solomorne" },
    { text: "Easy.", character: "Solomorne" },
    { text: "A Space Wolf never fails in their duty!", character: "Ulfar" },
    { text: "Both strong and wise is Ulfar!", character: "Ulfar" },
    { text: "Centuries of service and practice!", character: "Ulfar" },
    { text: "Was this supposed to be a challenge?", character: "Ulfar" },
    { text: "Too hard for a simple mon-keigh?", character: "Yrliet" },
    { text: "My success was inevitable.", character: "Yrliet" },
    { text: "A trivial task.", character: "Yrliet" },
  ],
  ten_sets_muscle: [
    { text: "Ugh... Pain and duty go hand in hand!", character: "Abelard" },
    { text: "I've suffered worse!", character: "Abelard" },
    { text: "Ugh... Brace yourself, Abelard!", character: "Abelard" },
    { text: "My ears are ringing!", character: "Abelard" },
    { text: "Ugh! Just a minor setback.", character: "Abelard" },
    { text: "I'm not injured... I'm enraged!", character: "Argenta" },
    { text: "I will... endure!", character: "Argenta" },
    { text: "Pain... cleanses the body!", character: "Argenta" },
    { text: "My faith shields me!", character: "Argenta" },
    { text: "It's... nothing!", character: "Argenta" },
    { text: "Emperor, deliver us!", character: "Cassia" },
    { text: "Gha! I won't go down easy!", character: "Heinrix" },
    { text: "Gha! Scorn the pain!", character: "Heinrix" },
    { text: "Gh.. Focus, von Calox, focus!", character: "Heinrix" },
    { text: "Can I... fall back now?", character: "Idira" },
    { text: "Ghm... Okay, now I'm really riled up!", character: "Jae" },
    { text: "Ugh... Too bad I never leave debts unpaid.", character: "Jae" },
    { text: "I feel nothing, fear nothing!", character: "Kibellah" },
    { text: "I will not die in dishonor!", character: "Kibellah" },
    { text: "Not enough!", character: "Marazhai" },
    { text: "Ugh, I am not a vessel for pain - I am its master!", character: "Marazhai" },
    { text: "Try harder!", character: "Marazhai" },
    { text: "Bring it on!", character: "Marazhai" },
    { text: "Damage is... negligible.", character: "Pasqal" },
    { text: "Ugh... Martyrdom is a reward.", character: "Pasqal" },
    { text: "Suffering... is part of the trial.", character: "Pasqal" },
    { text: "Flesh is weak, but iron knows no pain.", character: "Pasqal" },
    { text: "Another scar for my collection.", character: "Solomorne" },
    { text: "Arbitrators are made of plasteel!", character: "Solomorne" },
    { text: "Orders supersede pain.", character: "Solomorne" },
    { text: "Is that all you've got?", character: "Ulfar" },
  ],
  fifteen_sets_muscle: [
    { text: "Not my worst day... yet.", character: "Abelard" },
    { text: "Ugh... Time to... prove my mettle!", character: "Abelard" },
    { text: "I would revert to more conservative tactics.", character: "Abelard" },
    { text: "I need your aegis, oh Emperor!", character: "Argenta" },
    { text: "My soul shall become like fire!", character: "Argenta" },
    { text: "From the ashes I will rise!", character: "Argenta" },
    { text: "Ah... This is just... Too much for me.", character: "Cassia" },
    { text: "Don't you need a breathing navigator?", character: "Cassia" },
    { text: "My heart still beats.", character: "Cassia" },
    { text: "I'll channel my pain into anger!", character: "Heinrix" },
    { text: "I won't die here!", character: "Heinrix" },
    { text: "I can... make it!", character: "Heinrix" },
    { text: "Agh! I've never felt pain like this!", character: "Idira" },
    { text: "I... Feel cold...", character: "Idira" },
    { text: "Ugh, I definitely need a drink - or a medikit.", character: "Jae" },
    { text: "Gh, did my luck finally run out?", character: "Jae" },
    { text: "Looks like I need more augmentations.", character: "Jae" },
    { text: "Agh! A broken blade has no use!", character: "Kibellah" },
    { text: "Ugh! Death whispers my name.", character: "Kibellah" },
    { text: "I will hold on to my rage!", character: "Marazhai" },
    { text: "Savor this pain! Fuel the rage.", character: "Marazhai" },
    { text: "Integrity failure detected.", character: "Pasqal" },
    { text: "Hydraulics... are... failing.", character: "Pasqal" },
    { text: "The flesh betrays me!", character: "Pasqal" },
    { text: "It's time... to regroup.", character: "Solomorne" },
    { text: "I've been given no order to die!", character: "Solomorne" },
    { text: "Gha! It's just a scratch!", character: "Ulfar" },
    { text: "Ugh... Do not... give into emotions...", character: "Yrliet" },
    { text: "My exile... has not ended yet!", character: "Yrliet" },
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
    { text: "The world is full of colors I've never seen before!", character: "Cassia" },
    { text: "I've never wandered so much before!", character: "Cassia" },
    { text: "It is my destiny to traverse the unknown!", character: "Cassia" },
    { text: "We have no time to lose!", character: "Heinrix" },
    { text: "My mind is focused.", character: "Heinrix" },
    { text: "I love to lead!", character: "Jae" },
    { text: "Where's the profit in this?", character: "Jae" },
    { text: "Every day - a new opportunity!", character: "Jae" },
    { text: "Another step. Another thread.", character: "Kibellah" },
    { text: "Death walks with me.", character: "Kibellah" },
    { text: "Follow my steps.", character: "Kibellah" },
    { text: "No sleep, no rest. Only duty, only death.", character: "Kibellah" },
    { text: "I hate this tiresome lull!", character: "Marazhai" },
    { text: "Keep up! Or be left behind.", character: "Marazhai" },
    { text: "Calculating optimal route.", character: "Pasqal" },
    { text: "Locomotives are fully operational.", character: "Pasqal" },
    { text: "Activating Motive Force reserves.", character: "Pasqal" },
    { text: "I'm on my way.", character: "Solomorne" },
    { text: "Moving out.", character: "Solomorne" },
    { text: "Heavy is the gait of the Wolf.", character: "Ulfar" },
    { text: "I come.", character: "Ulfar" },
    { text: "I forge a path through the sagas.", character: "Ulfar" },
    { text: "I'm on the hunt.", character: "Ulfar" },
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
    { text: "Bloody Throne, we did it!", character: "Jae" },
    { text: "Blessed be the righteous fury of the Exalted One!", character: "Jae" },
    { text: "A barbaric display! I'm surprised we survived.", character: "Yrliet" },
    { text: "An unsophisticated victory.", character: "Yrliet" },
  ],
};
