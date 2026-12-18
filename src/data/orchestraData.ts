export interface OrchestraSection {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  instruments: string[];
  description: string;
}

export interface RepertoirePiece {
  order: string;
  title: string;
  composer: string;
  arrangement: string;
  highlight: string;
}

export const ORCHESTRA_INFO = {
  eyebrow: "Sacred Music & Ensemble",
  title: "The Salvator Mundi Orchestra & Choir",
  subtitle:
    "Uniting strings, woodwinds, brass, keyboard, and choral harmony inside Dharmaloka Hall, University of Kelaniya for a midnight celebration of sacred Christmas music.",
  venueLine: "Dharmaloka Hall · University of Kelaniya · 21 December 2026 · 6:30 PM",
};

export const ORCHESTRA_SECTIONS: OrchestraSection[] = [
  {
    id: "strings",
    numeral: "I",
    title: "Strings Ensemble",
    subtitle: "Warm Nocturne Harmonies",
    instruments: ["First Violins", "Second Violins", "Violas", "Cellos", "Double Bass"],
    description:
      "Carrying the lyrical heart of the carol service with legato phrasing, soaring descants, and tender candlelight interludes.",
  },
  {
    id: "woodwinds",
    numeral: "II",
    title: "Woodwinds & Brass",
    subtitle: "Royal Fanfare & Shepherd Melodies",
    instruments: ["Concert Flutes", "Oboe & Clarinet", "French Horns", "Trumpets"],
    description:
      "From gentle pastoral flute solos to majestic brass fanfares heralding the birth of Christ across Dharmaloka Hall.",
  },
  {
    id: "keys",
    numeral: "III",
    title: "Grand Piano & Sanctuary Keys",
    subtitle: "Harmonic Foundation",
    instruments: ["Concert Grand Piano", "Pipe Organ Voices", "Celesta & Chimes"],
    description:
      "Anchoring every congregational hymn and choral anthem with resonant cathedral chords and shimmering celesta accents.",
  },
  {
    id: "percussion",
    numeral: "IV",
    title: "Percussion & Bells",
    subtitle: "Festive Radiance",
    instruments: ["Timpani", "Tubular Bells", "Sleigh Bells", "Suspended Cymbals"],
    description:
      "Adding ceremonial depth and celebratory sparkle to the grand processional and jubilant finale carols.",
  },
  {
    id: "choir",
    numeral: "V",
    title: "University Sanctuary Choir",
    subtitle: "Four-Part Sacred Polyphony",
    instruments: ["Sopranos", "Altos", "Tenors", "Basses"],
    description:
      "Rich four-part choral arrangements weaving Latin, English, and classic carol traditions into an unforgettable evening of worship.",
  },
];

export const ORCHESTRA_REPERTOIRE: RepertoirePiece[] = [
  {
    order: "01",
    title: "Once in Royal David's City",
    composer: "Henry John Gauntlett · arr. David Willcocks",
    arrangement: "Solo Voice, Choir, Strings & Brass Fanfare",
    highlight: "Candlelight Processional Opening",
  },
  {
    order: "02",
    title: "O Come, O Come, Emmanuel",
    composer: "15th Century French Plainsong",
    arrangement: "Chamber Strings, Solo Flute & SATB Choir",
    highlight: "Advent Prophecy Meditation",
  },
  {
    order: "03",
    title: "O Holy Night (Cantique de Noël)",
    composer: "Adolphe Adam",
    arrangement: "Full Orchestra, Soloist & Swelling Choir",
    highlight: "Centrepiece Orchestral Anthem",
  },
  {
    order: "04",
    title: "Silent Night, Holy Night",
    composer: "Franz Xaver Gruber",
    arrangement: "Hushed Strings, Acoustic Harp/Piano & Candlelight Chorus",
    highlight: "Passing of the Flame Vigil",
  },
  {
    order: "05",
    title: "O Come, All Ye Faithful (Adeste Fideles)",
    composer: "John Francis Wade",
    arrangement: "Full Orchestra, Timpani, Brass Descant & Congregation",
    highlight: "Grand Celebratory Hymn",
  },
  {
    order: "06",
    title: "Joy to the World",
    composer: "Lowell Mason / G. F. Handel",
    arrangement: "Full Ensemble Finale with Tubular Bells",
    highlight: "Royal Benediction & Recessional",
  },
];
