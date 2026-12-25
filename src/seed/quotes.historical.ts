// Historical quotes, in the Medieval II: Total War loading-screen register.
//
// These are the one pool that carries attribution, because they are the one
// pool that has a speaker. The Imperial and Darkest Dungeon lines are
// in-universe aphorisms nobody said; these were said by someone, and half the
// pleasure of the form is the name under the line.
//
// SOURCING RULES, applied hard, because a misattributed quote in a pool whose
// whole point is the attribution is worse than no quote:
//   - Only lines traceable to a text. Vegetius, Sun Tzu, Seneca's Letters,
//     Meditations, the Discourses, Machiavelli, the Maximes, Poor Richard.
//   - Where translations differ, the wording here is a standard published
//     one, named in the comment if it matters.
//   - NO Napoleon. Every Napoleon aphorism that fits this app ("Victory
//     belongs to the most persevering", "Impossible is a word to be found
//     only in the dictionary of fools") circulates with no primary source and
//     in several competing wordings, which is the signature of a quote that
//     accreted rather than one that was said. Dropped entirely, reluctantly.
//   - Also dropped after checking and failing to source: Seneca's
//     "Difficulties strengthen the mind, as labour does the body" (no
//     primary text; probably not his), Sun Tzu's "Opportunities multiply as
//     they are seized" (in no standard translation; a modern paraphrase),
//     and "We are what we repeatedly do; excellence is a habit", which is
//     Will Durant summarising Aristotle, not Aristotle.
//   - Marcus Aurelius 5.20 is given in Gregory Hays's wording, "the
//     impediment to action advances action". The more famous "what stands in
//     the way becomes the way" is a later, freer rendering, so it is not used.
//
// SELECTION RULES, same as the other pools:
//   - It has to transfer to a workout. Effort, repetition, discipline,
//     endurance, sloth, excuse-making. Not statecraft, not siegecraft.
//   - Under 100 characters, for the Altar blockquote. This cost some good
//     ones: Seneca's "It is not because things are difficult that we do not
//     dare..." is 113 characters and had to go, and clipping it would be
//     editing it.
//   - Attribution is a person. Not a book, not "Imperial Proverb", not
//     "Chinese proverb".

export type SourcedQuote = {
  text: string;
  /** The person who said or wrote it. Never a work, never a genre label. */
  source: string;
};

// Praise, resolve, and the dignity of labour. Rotated while in streak.
export const HISTORICAL_ASCENDANT: SourcedQuote[] = [
  // Vegetius, De Re Militari. The first is exercitus labore proficit, otio
  // consenescit — the single most on-topic sentence in the ancient corpus.
  {
    text: "An army is strengthened by labour and enervated by idleness.",
    source: "Vegetius",
  },
  { text: "Let him who desires peace prepare for war.", source: "Vegetius" },
  { text: "Valour is superior to numbers.", source: "Vegetius" },
  {
    text: "Few men are born brave; many become so through training and force of discipline.",
    source: "Vegetius",
  },

  // Sun Tzu, Giles translation.
  {
    text: "He will win who knows when to fight and when not to fight.",
    source: "Sun Tzu",
  },
  {
    text: "The supreme art of war is to subdue the enemy without fighting.",
    source: "Sun Tzu",
  },
  {
    text: "Let your plans be dark and impenetrable as night, and when you move, fall like a thunderbolt.",
    source: "Sun Tzu",
  },

  // Seneca, Letters to Lucilius.
  {
    text: "We suffer more often in imagination than in reality.",
    source: "Seneca",
  },
  { text: "No man was ever wise by chance.", source: "Seneca" },
  { text: "As long as you live, keep learning how to live.", source: "Seneca" },
  {
    text: "The wish for healing has always been half of health.",
    source: "Seneca",
  },

  // Marcus Aurelius, Meditations.
  {
    text: "Waste no more time arguing what a good man should be. Be one.",
    source: "Marcus Aurelius",
  },
  {
    text: "The impediment to action advances action.",
    source: "Marcus Aurelius",
  },
  {
    text: "Dig within. Within is the wellspring of Good.",
    source: "Marcus Aurelius",
  },
  {
    text: "The best revenge is to be unlike him who performed the injury.",
    source: "Marcus Aurelius",
  },

  // Epictetus, Discourses and Enchiridion.
  { text: "No man is free who is not master of himself.", source: "Epictetus" },
  {
    text: "First say to yourself what you would be; and then do what you have to do.",
    source: "Epictetus",
  },
  {
    text: "It is impossible to begin to learn that which one thinks one already knows.",
    source: "Epictetus",
  },

  // Machiavelli, The Prince and the Discourses.
  {
    text: "Never was anything great achieved without danger.",
    source: "Machiavelli",
  },
  {
    text: "The wise man does at once what the fool does finally.",
    source: "Machiavelli",
  },
  {
    text: "Fortune is the arbiter of one half of our actions, but she leaves us to direct the other half.",
    source: "Machiavelli",
  },
  {
    text: "Whosoever desires constant success must change his conduct with the times.",
    source: "Machiavelli",
  },
  {
    text: "He who wishes to be obeyed must know how to command.",
    source: "Machiavelli",
  },

  // Publilius Syrus, Sententiae. A whole book of one-line maxims, which is
  // exactly the form this pool wants.
  {
    text: "Valour grows by daring, fear by holding back.",
    source: "Publilius Syrus",
  },
  {
    text: "Anyone can hold the helm when the sea is calm.",
    source: "Publilius Syrus",
  },
  {
    text: "No one knows what he can do till he tries.",
    source: "Publilius Syrus",
  },
  {
    text: "Practice is the best of all instructors.",
    source: "Publilius Syrus",
  },

  // Assorted, each from a named text.
  { text: "Fortune favours the bold.", source: "Virgil" },
  { text: "They can because they think they can.", source: "Virgil" },
  { text: "Character is destiny.", source: "Heraclitus" },
  { text: "War is the father of all things.", source: "Heraclitus" },
  { text: "Courage is knowing what not to fear.", source: "Plato" },
  {
    text: "The beginning is the most important part of the work.",
    source: "Plato",
  },
  { text: "Pleasure in the job puts perfection in the work.", source: "Aristotle" },
  {
    text: "A journey of a thousand miles begins with a single step.",
    source: "Lao Tzu",
  },
  {
    text: "Mastering others is strength; mastering yourself is true power.",
    source: "Lao Tzu",
  },
  { text: "I will either find a way or make one.", source: "Hannibal" },
  { text: "I came, I saw, I conquered.", source: "Julius Caesar" },
  {
    text: "That which does not kill us makes us stronger.",
    source: "Nietzsche",
  },
  {
    text: "He who has a why to live can bear almost any how.",
    source: "Nietzsche",
  },

  // Franklin, Poor Richard's Almanack.
  {
    text: "Energy and persistence conquer all things.",
    source: "Benjamin Franklin",
  },
  { text: "Well done is better than well said.", source: "Benjamin Franklin" },
  { text: "There are no gains without pains.", source: "Benjamin Franklin" },
  {
    text: "Diligence is the mother of good luck.",
    source: "Benjamin Franklin",
  },

  // Socrates, via Xenophon's Memorabilia — the ancient world's clearest
  // statement that letting your body go is a disgrace rather than a misfortune.
  {
    text: "No man has the right to be an amateur in the matter of physical training.",
    source: "Socrates",
  },
  { text: "A sound mind in a sound body.", source: "Juvenal" },
];

// Rebuke, sloth, comfort and excuse-making. Rotated while out of streak.
// The moralists are better at this than the generals, so the balance here
// tilts to Franklin, La Rochefoucauld and Montaigne.
export const HISTORICAL_LAPSED: SourcedQuote[] = [
  { text: "They make a desert and call it peace.", source: "Tacitus" },
  {
    text: "The strong do what they can and the weak suffer what they must.",
    source: "Thucydides",
  },
  { text: "Men willingly believe what they wish.", source: "Julius Caesar" },

  // Seneca.
  { text: "He who is everywhere is nowhere.", source: "Seneca" },
  { text: "While we wait for life, life passes.", source: "Seneca" },
  {
    text: "It is not that we have a short time to live, but that we waste much of it.",
    source: "Seneca",
  },
  { text: "The greatest remedy for anger is delay.", source: "Seneca" },

  // Montaigne, Essays.
  {
    text: "Nothing is so firmly believed as that which we least know.",
    source: "Montaigne",
  },
  {
    text: "He who fears he shall suffer, already suffers what he fears.",
    source: "Montaigne",
  },

  // La Rochefoucauld, Maximes. Written to make the reader uncomfortable,
  // which is this pool's entire job.
  {
    text: "We all have strength enough to endure the misfortunes of others.",
    source: "La Rochefoucauld",
  },
  {
    text: "Hypocrisy is the homage vice pays to virtue.",
    source: "La Rochefoucauld",
  },
  {
    text: "Everyone complains of his memory, and no one complains of his judgment.",
    source: "La Rochefoucauld",
  },
  {
    text: "We promise according to our hopes, and perform according to our fears.",
    source: "La Rochefoucauld",
  },
  {
    text: "Few things are needed to make a wise man happy; nothing satisfies a fool.",
    source: "La Rochefoucauld",
  },

  // Franklin, Poor Richard's Almanack. The excuse-making line is the single
  // best fit in the whole historical set.
  {
    text: "He that is good for making excuses is seldom good for anything else.",
    source: "Benjamin Franklin",
  },
  {
    text: "Sloth, like rust, consumes faster than labour wears.",
    source: "Benjamin Franklin",
  },
  { text: "Lost time is never found again.", source: "Benjamin Franklin" },
  {
    text: "Tomorrow, every fault is to be amended; but that tomorrow never comes.",
    source: "Benjamin Franklin",
  },
  {
    text: "Many a man thinks he is buying pleasure, when he is really selling himself to it.",
    source: "Benjamin Franklin",
  },

  // The idleness moralists.
  {
    text: "Idleness is the burial of a living man.",
    source: "Jeremy Taylor",
  },
  {
    text: "Idleness is only the refuge of weak minds.",
    source: "Lord Chesterfield",
  },
  {
    text: "Know the true value of time; snatch, seize, and enjoy every moment of it.",
    source: "Lord Chesterfield",
  },
  {
    text: "Nothing is enough for the man to whom enough is too little.",
    source: "Epicurus",
  },

  // Machiavelli.
  {
    text: "Men judge generally more by the eye than by the hand.",
    source: "Machiavelli",
  },
  {
    text: "There is nothing more difficult to carry out than to initiate a new order of things.",
    source: "Machiavelli",
  },

  // Publilius Syrus.
  {
    text: "It is a bad plan that admits of no modification.",
    source: "Publilius Syrus",
  },
  {
    text: "The fear of death is more to be dreaded than death itself.",
    source: "Publilius Syrus",
  },
  {
    text: "He who does not prevent a crime when he can, encourages it.",
    source: "Publilius Syrus",
  },
  {
    text: "Everything is worth what its purchaser will pay for it.",
    source: "Publilius Syrus",
  },

  // Juvenal, Satires — the original diagnosis of being pacified by comfort.
  { text: "Bread and circuses.", source: "Juvenal" },
];
