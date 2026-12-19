export interface ChoirDivision {
  id: string;
  numeral: string;
  voicePart: string;
  subtitle: string;
  members: string[];
}

export interface OrchestraMusician {
  name: string;
  instrument: string;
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
      "Amanda",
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
 * Orchestra Musicians — Person Name + Instrument
 */
export const ORCHESTRA_MUSICIANS: OrchestraMusician[] = [
  { name: "Kevan", instrument: "Keyboard" },
  { name: "Sheveen", instrument: "Keyboard" },
  { name: "Bro. Shyan", instrument: "Rhythm Guitar" },
  { name: "Vibhu", instrument: "Rhythm Guitar" },
  { name: "Enosh", instrument: "Rhythm Guitar" },
  { name: "Hiran", instrument: "Bass Guitar" },
  { name: "Chanul", instrument: "Drums" },
];

/**
 * Featured instruments displayed cleanly until individual player names are provided.
 */
export const ORCHESTRA_INSTRUMENTS: string[] = [
  "Violins",
  "Cello",
  "Concert Flute",
  "Grand Piano & Keys",
  "Acoustic & Bass Guitar",
  "Percussion & Chimes",
];
