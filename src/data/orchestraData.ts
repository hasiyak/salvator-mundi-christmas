export interface ChoirDivision {
  id: string;
  numeral: string;
  voicePart: string;
  subtitle: string;
  members: string[];
}

export interface OrchestraSection {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  instruments: string[];
  members: string[];
  description: string;
}

export const ORCHESTRA_INFO = {
  eyebrow: "Sacred Voices & Instrumental Ensemble",
  title: "The Salvator Mundi Choir & Orchestra",
  subtitle:
    "Four-part sacred choral harmony paired with live orchestral accompaniment inside Dharmaloka Hall, University of Kelaniya.",
  venueLine: "Dharmaloka Hall · University of Kelaniya · 21 December 2026 · 6:30 PM",
};

/**
 * Choir Divisions — Ordered Strictly: Soprano, Alto, Tenor, Bass
 */
export const CHOIR_DIVISIONS: ChoirDivision[] = [
  {
    id: "soprano",
    numeral: "I",
    voicePart: "Soprano",
    subtitle: "Upper Melodic Voices",
    members: [
      "Prashan",
      "Sithum",
      "Hansanee",
      "Malindi",
      "Melka",
      "Aloka",
      "Yasuri",
      "Imasha",
      "Pawani",
      "Shakya",
      "Pramila",
      "Nethuni",
      "Imash",
    ],
  },
  {
    id: "alto",
    numeral: "II",
    voicePart: "Alto",
    subtitle: "Warm Inner Harmonies",
    members: [
      "Shakya",
      "Sathushi",
      "Nimansa",
      "Shavian",
      "Chathuki",
      "Rashmi",
    ],
  },
  {
    id: "tenor",
    numeral: "III",
    voicePart: "Tenor",
    subtitle: "Lyrical Counter-Melodies",
    members: ["Russel", "Sakuntha", "Shehan", "Chenul", "Kasun"],
  },
  {
    id: "bass",
    numeral: "IV",
    voicePart: "Bass",
    subtitle: "Resonant Choral Foundation",
    members: ["Shevon", "Mishen", "Hansaka", "Archana", "Tiran", "Eranga"],
  },
];

/**
 * Separate Orchestra Ensemble Section (Displayed Below the Choir)
 * Add individual orchestra player names to each section's `members` array anytime.
 */
export const ORCHESTRA_SECTIONS: OrchestraSection[] = [
  {
    id: "strings",
    numeral: "I",
    title: "Strings Ensemble",
    subtitle: "Warm Nocturne Harmonies",
    instruments: ["First Violins", "Second Violins", "Violas", "Cellos", "Double Bass"],
    members: [],
    description:
      "Carrying the lyrical heart of the carol service with legato phrasing, soaring descants, and tender candlelight interludes.",
  },
  {
    id: "woodwinds",
    numeral: "II",
    title: "Woodwinds & Brass",
    subtitle: "Royal Fanfare & Pastoral Melodies",
    instruments: ["Concert Flutes", "Oboe & Clarinet", "French Horns", "Trumpets"],
    members: [],
    description:
      "From gentle pastoral flute solos to majestic brass fanfares heralding the birth of Christ across Dharmaloka Hall.",
  },
  {
    id: "keys",
    numeral: "III",
    title: "Grand Piano & Sanctuary Keys",
    subtitle: "Harmonic Foundation",
    instruments: ["Concert Grand Piano", "Pipe Organ Voices", "Celesta & Chimes"],
    members: [],
    description:
      "Anchoring every congregational hymn and choral anthem with resonant cathedral chords and shimmering celesta accents.",
  },
  {
    id: "percussion",
    numeral: "IV",
    title: "Percussion & Bells",
    subtitle: "Festive Radiance",
    instruments: ["Timpani", "Tubular Bells", "Sleigh Bells", "Suspended Cymbals"],
    members: [],
    description:
      "Adding ceremonial depth and celebratory sparkle to the grand processional and jubilant finale carols.",
  },
];
