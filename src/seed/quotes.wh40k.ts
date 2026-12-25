// Imperial "Thoughts for the Day", curated into the two Altar mood pools.
//
// Source: wh40k.lexicanum.com/wiki/Thought_for_the_day, which tabulates each
// aphorism against the Games Workshop publication and page it came from. The
// per-quote `source` strings below are that citation, carried over verbatim.
//
// HOW THESE WERE OBTAINED, because it bears on whether to trust them:
// Lexicanum sits behind Cloudflare and refuses automated fetches (403), so
// the page was read from its Internet Archive snapshot of 4 June 2026. The
// 402 rows were parsed out of the article's tables and the selections below
// are INDICES into that parse -- no quote was retyped by hand, which is the
// only way to be sure a curation pass has not quietly reworded anything.
//
// WHAT WAS CUT, roughly 300 of 402:
//   - Everything about purging, mutants, aliens and heresy-as-crime. It is
//     the bulk of the page and none of it means anything over a set counter.
//   - The anti-intellectual seam ("An Empty Mind Is A Loyal Mind", "Blessed
//     is the mind too small for doubt"). Funny in a codex, not on a screen
//     you look at forty times a week.
//   - Anything needing a second clause to land, and anything whose joke is
//     an in-universe reference.
// What survived is the seam about labour, endurance, discipline and the cost
// of stopping -- which is what this application is actually about, and which
// the Imperial register happens to serve better than any invented line did.
//
// ONE REPAIR: the citation for "Hard work conquers everything" read
// "pg. 253<Dark Heresy Core Rulebook" -- a literal &lt; in the wiki source
// where its own ";" separator belongs. That is the wiki's typo, not a parse
// error, and it is normalised to the separator used by every other
// multi-source row. No quote text was altered anywhere.
//
// NOTE: these are verbatim Games Workshop text, held as a curated and cited
// selection rather than a mirror of the page. The remaining ~300 stay out.

import type { SourcedQuote } from "./quotes.darkestDungeon";

const TFTD_SOURCE_NOTE = "Thought for the Day";
export { TFTD_SOURCE_NOTE };

/** Shown while the streak holds: labour, endurance, work repaid. */
export const WH40K_ASCENDANT: SourcedQuote[] = [
  { text: "A dedicated life may reach the end of infinity.", source: "White Dwarf 97 (UK), pg. 62, Chapter Approved" },
  { text: "A wise man learns from the death of others.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 116" },
  { text: "Be Pure.", source: "Warhammer 40,000: Rogue Trader, pg. 74" },
  { text: "Big guns never tire.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 98" },
  { text: "Brave are they who know everything yet fear nothing.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 218" },
  { text: "Courage comes from duty.", source: "Only War: Shield of Humanity, pg. 12" },
  { text: "Courage is the mastery of fear - not the absence of fear.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 178" },
  { text: "Drink deep of victory and remember the fallen.", source: "Codex: Blood Angels (3rd Edition), pg. 7" },
  { text: "Duty prevails.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 258" },
  { text: "Even a man who has nothing can still offer his life.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 215; Warhammer 40,000 5th Edition Rulebook, pg. 95" },
  { text: "Faith is stronger than Adamantium.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 173" },
  { text: "Faith without deeds is worthless.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 100; Codex: Space Marines (4th Edition), pg. 20" },
  { text: "Hard work conquers everything.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 253; Dark Heresy Core Rulebook, pg. 41" },
  { text: "Hatred steels our resolve.", source: "Codex: Deathwatch - Watch-Fortress Edition, inscriptions on the books" },
  { text: "Honour is what a pure mind knows about itself.", source: "Imperial Armour Volume Two (First Edition), pg. 209" },
  { text: "In courage we have no equals.", source: "Imperial Armour Volume Two (First Edition), pg. 206" },
  { text: "In the darkest of moments, the Emperor’s light shines brightest.", source: "Regimental Standard Official Blog (last accessed 16 April 2016)" },
  { text: "Know No Fear.", source: "Warhammer 40,000: Rogue Trader, pg. 82" },
  { text: "Knowledge is half the battle.", source: "Imperial Armour - Imperial Vehicles for Warhammer 40,000, pg. 26" },
  { text: "Know your destination before you set out", source: "Codex: Assassins (2nd Edition), pg. 5" },
  { text: "Know your duty!", source: "Warhammer 40,000 4th Edition Rulebook, pg. 45" },
  { text: "Labour long in his sight.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 146" },
  { text: "Look to your wargear!", source: "Warhammer 40,000 4th Edition Rulebook, pg. 75" },
  { text: "Losses are acceptable. Failure is not.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 192" },
  { text: "My armour is contempt.", source: "Warhammer 40,000 3rd Edition Rulebook, pg. 117; Warhammer 40,000 4th Edition Rulebook, pg. 32; Warhammer 40,000 5th Edition Rulebook, pg. 68" },
  { text: "Nothing of value was earned without pain.", source: "Warhammer 40,000 8th Edition Rulebook, pg. 42" },
  { text: "Only in death does duty end.", source: "Warhammer 40,000 3rd Edition Rulebook, pg. 74; Codex: Necrons (3rd Edition), pg. 49; Codex: Space Marines (4th Edition), pg. 73; Warhammer 40,000 5th Edition Rulebook, pg. 66" },
  { text: "On the battlefield, valour is the lifeblood of victory.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 48" },
  { text: "Over the faithful, fear has no dominion", source: "Imperial Armour Volume Two (First Edition), pg. 232" },
  { text: "Perseverance and silence are the highest virtues", source: "Warhammer 40,000 4th Edition Rulebook, pg. 208; White Dwarf November 2019, pg. 51" },
  { text: "Power resides in the will of the Righteous", source: "Warhammer 40,000 4th Edition Rulebook, pg. 73" },
  { text: "Prayer cleanses the soul, but pain cleanses the body", source: "Codex: Black Templars (4th Edition), pg. 4; Warhammer 40,000 3rd Edition Rulebook, pg. 10; Warhammer 40,000 4th Edition Rulebook, pg. 192" },
  { text: "Pure in body, pure in heart", source: "Codex: Tau (3rd Edition), pg. 51" },
  { text: "Reach out to embrace the glories that will come", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 124" },
  { text: "Rejoice in service!", source: "Warhammer 40,000 4th Edition Rulebook, pg. 176" },
  { text: "Seek honour as you act, and you will know no fear.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 248" },
  { text: "Success is commemorated. Failure merely remembered.", source: "Warhammer 40,000 Chapter Approved - The Book of the Astronomican, pg. 104; Warhammer 40,000 3rd Edition Rulebook, pg. 79; Warhammer 40,000 4th Edition Rulebook, pg. 200; Codex: Space Marines (4th Edition), pg. 27" },
  { text: "The industrious may escape death.", source: "White Dwarf 96 (UK), pg. 51, Chapter Approved" },
  { text: "The keenest blade is righteous hatred.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 95" },
  { text: "The path of righteousness leads to the palace of wisdom", source: "Imperial Armour Volume Two (First Edition), pg. 195" },
  { text: "The same hammer that shatters the glass, forges the steel.", source: "Imperial Armour Volume One - Second Edition: Imperial Guard, pg. 222" },
  { text: "There is no cowardice in faith", source: "Warhammer 40,000 4th Edition Rulebook, pg. 257" },
  { text: "There is no fear in conviction", source: "Warhammer 40,000 4th Edition Rulebook, pg. 256" },
  { text: "There is no greater glory than a lifetime of dutiful service", source: "Warhammer 40,000 4th Edition Rulebook, pg. 92" },
  { text: "There is no salvation without suffering.", source: "Codex: Dark Angels (3rd Edition), pg. 20" },
  { text: "There is no substitute for zeal", source: "Warhammer 40,000 4th Edition Rulebook, pg. 41; Warhammer 40,000 5th Edition Rulebook, pg. 40" },
  { text: "There is purity of purpose in the faith of the just", source: "Warhammer 40,000 4th Edition Rulebook, pg. 37" },
  { text: "Those who act in honour cannot fail.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 128" },
  { text: "True happiness stems only from duty", source: "Warhammer 40,000 4th Edition Rulebook, pg. 187" },
  { text: "Victory needs no explanation, defeat allows none.", source: "Codex: Space Marines (4th Edition), pg. 56; Warhammer 40,000 3rd Edition Rulebook, pg. 57;" },
  { text: "We are all a weapon in the hands of the Emperor.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 110" },
  { text: "Will is not enough. Act!", source: "Imperial Armour Volume One - Second Edition: Imperial Guard, pg. 220" },
  { text: "Words do not win wars. Deeds do.", source: "Imperial Armour - Imperial Vehicles for Warhammer 40,000, pg. 60" },
  { text: "Work earns salvation", source: "Warhammer 40,000 4th Edition Rulebook, pg. 227" },
  { text: "Your honour is your life. Let none dispute it.", source: "Conquest of Armageddon (Novel), pre-prologue" },
];

/** Shown when the streak has lapsed: negligence, laxity, the cost of stopping. */
export const WH40K_LAPSED: SourcedQuote[] = [
  { text: "A coward’s only reward is to live in fear another day.", source: "Regimental Standard Official Blog (last accessed 16 April 2016)" },
  { text: "A moment of laxity spawns a lifetime of heresy.", source: "Codex: Dark Angels (3rd Edition), pg. 5" },
  { text: "All our ignorances bring us closer to annihilation.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 44" },
  { text: "Appeasement is a curse.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 82" },
  { text: "Better crippled in body than corrupt in mind.", source: "Warhammer 40,000: Rogue Trader, pg. 182; Warhammer 40,000 3rd Edition Rulebook, pg. 119" },
  { text: "By the manner of our death are we judged.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 234" },
  { text: "Call no man happy until he is dead.", source: "Codex: Imperial Guard (3rd Edition), pg. 23" },
  { text: "Cease purpose and die.", source: "Warhammer 40,000: Compendium, pg. 93" },
  { text: "Curse now the death in vain.", source: "Codex: Space Marines (4th Edition), pg. 77" },
  { text: "Dark dreams lie upon the heart.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 83" },
  { text: "Do Not Wait for Death.", source: "Warhammer 40,000: Rogue Trader, pg. 85" },
  { text: "Doubt forms the path to damnation.", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 178" },
  { text: "Doubt is a sign of weakness.", source: "Codex: Black Templars (4th Edition), pg. 27; Warhammer 40,000 4th Edition Rulebook, pg. 235" },
  { text: "Every lone spirit doubts his strength.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 177" },
  { text: "Excuses are the refuge of the weak.", source: "Codex: Black Templars (4th Edition), pg. 20; Warhammer 40,000 4th Edition Rulebook, pg. 199" },
  { text: "Fear denies faith.", source: "Warhammer 40,000: Dawn of War, Classics Menu 'Thought for the Day'" },
  { text: "Foolish are those who fear nothing, yet claim to know everything.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 214" },
  { text: "For a warrior the only crime is cowardice.", source: "Warhammer 40,000: Rogue Trader, pg. 238" },
  { text: "Forgiveness is a sign of weakness.", source: "Codex: Space Marines (4th Edition), pg. 74" },
  { text: "Happiness is a delusion of the weak.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 216" },
  { text: "Heresy grows from idleness.", source: "Codex: Black Templars (4th Edition), pg. 44; Warhammer 40,000 4th Edition Rulebook, pg. 220" },
  { text: "Hope is the beginning of unhappiness.", source: "Warhammer 40,000: Compendium, pg. 71; Warhammer 40,000 3rd Edition Rulebook, pg. 95; Warhammer 40,000 4th Edition Rulebook, pg. 85; Warhammer 40,000 5th Edition Rulebook, pg. 53" },
  { text: "Hope is the first step on the road to disappointment.", source: "Codex: Imperial Guard (3rd Edition, 2nd Codex), pg. 59; Warhammer 40,000 3rd Edition Rulebook, pg. 52; Warhammer 40,000 4th Edition Rulebook, pg. 231" },
  { text: "It is better for a man to be afraid than happy.", source: "Warhammer 40,000 8th Edition Rulebook, pg. 40" },
  { text: "Leniency is a sign of weakness!", source: "Warhammer 40,000 4th Edition Rulebook, pg. 251" },
  { text: "Life is a prison, death a release", source: "Codex: Black Templars (4th Edition), pg. 41; Warhammer 40,000 4th Edition Rulebook, pg. 123" },
  { text: "Mercy is a sign of weakness.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 204; Codex: Space Marines (4th Edition), pg. 69" },
  { text: "Obedience is not enough.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 78" },
  { text: "Pain is an illusion caused by fear", source: "Imperial Armour Volume Two - Space Marines and Forces of the Inquisition, pg. 130" },
  { text: "Pain is an illusion of the senses, despair is an illusion of the mind.", source: "Warhammer 40,000 3rd Edition Rulebook, pg. 81; Warhammer 40,000 4th Edition Rulebook, pg. 13 Codex: Black Templars (4th Edition), pg. 17" },
  { text: "Sins hidden in the heart turn all into decay.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 133" },
  { text: "Sorrow awaits the foolhardy", source: "Codex: Armageddon (3rd Edition), pg. 4" },
  { text: "The burden of failure is the most terrible punishment of all", source: "Warhammer 40,000 4th Edition Rulebook, pg. 8" },
  { text: "The fear of death is more to be dreaded than death itself", source: "Imperial Armour Volume Two (First Edition), pg. 214" },
  { text: "The flesh is weak. The weak shall perish.", source: "Index Astartes III, pg. 3" },
  { text: "The greatest man is but a ripple on the surface of space", source: "Warhammer 40,000: Compendium, pg. 76" },
  { text: "The only crime is cowardice.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 222" },
  { text: "The truly wise are always afraid", source: "Warhammer 40,000 4th Edition Rulebook, pg. 222" },
  { text: "The truth is terrible to bear.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 197" },
  { text: "The wage of negligence is utter destruction.", source: "Codex: Armageddon (3rd Edition), pg. 5; Conquest of Armageddon (Novel), pre-prologue" },
  { text: "There are no answers. Only Death.", source: "Warhammer 40,000: Rogue Trader, pg. 76" },
  { text: "There is nothing to fear but failure", source: "Codex: Black Templars (4th Edition), pg. 25; Warhammer 40,000 4th Edition Rulebook, pg. 225" },
  { text: "Timidity begets Indecision; Indecision begets Treachery", source: "Warhammer 40,000 4th Edition Rulebook, pg. 195" },
  { text: "To admit defeat is to blaspheme against the Emperor", source: "Codex: Black Templars (4th Edition), pg. 3" },
  { text: "To die without purpose is not a service.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 193" },
  { text: "To fail in the service of the Emperor is the greatest of sins.", source: "Imperial Armour Volume One - Imperial Guard and Imperial Navy, pg. 182" },
  { text: "To withdraw in disgust is not apathy.", source: "Warhammer 40,000 4th Edition Rulebook, pg. 124" },
  { text: "Wisdom is the beginning of fear.", source: "Warhammer 40,000: Compendium, pg. 80; Codex: Dark Eldar (3rd Edition), pg. 4; Codex: Eye of Terror (3rd Edition), pg. 15; Warhammer 40,000 4th Edition Rulebook, pg. 121; Codex: Black Templars (4th Edition), pg. 53; Warhammer 40,000 5th Edition Rulebook, pg. 3" },
];
