export interface LiturgyItem {
  numeral: string;
  title: string;
  description: string;
  carol: string;
  scripture?: string;
}

export interface EventDetail {
  label: string;
  value: string;
  sublabel: string;
  icon: "calendar" | "clock" | "landmark" | "sparkles";
}

export interface ContactPerson {
  role: string;
  name: string;
  phone: string;
  tel: string;
}

export const EVENT_INFO = {
  title: "Salvator Mundi",
  subtitle: "Annual Christmas Carol Service",
  kicker: "A Royal Christmas Carol Proclamation",
  heroHeading: "You Are Cordially Invited",
  heroSubtitle:
    "Gather beneath the midnight star of Bethlehem at Dharmaloka Hall, University of Kelaniya for an evening of sacred carols, ancient scripture, and silver candlelight.",
  sacredEyebrow: "The Sacred Invitation",
  sacredHeading: "Salvator Mundi — Saviour of the World",
  verse:
    "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
  verseCite: "Luke 2:11",
  isoDateTime: "2026-12-21T18:30:00+05:30",
  dateDisplay: "Monday, 21 December 2026",
  timeDisplay: "6:30 PM",
  venueName: "Dharmaloka Hall",
  venueOrg: "University of Kelaniya",
  venueFull: "Dharmaloka Hall, University of Kelaniya",
  venueShort: "Dharmaloka Hall, University of Kelaniya · 6:30 PM",
  footerBrand: "Salvator Mundi • University of Kelaniya",
  footerNote:
    "May peace, light, and royal grace rest upon your household this Christmas.",
};

export const CHIEF_GUEST = {
  eyebrow: "Chief Guest of Honour",
  name: "Rev. Dr. W. P. Roshan Fernando",
  rank: "Senior Lecturer (Grade I)",
  role: "Head of the Department of Western Classical Culture and Christian Culture",
  faculty: "Faculty of Humanities, University of Kelaniya",
};

export const INVITATION_CONTACTS: ContactPerson[] = [
  { role: "President", name: "Sasindu", phone: "+94 75 498 6388", tel: "+94754986388" },
  { role: "Secretary", name: "Liyathma", phone: "+94 74 363 4365", tel: "+94743634365" },
];

export const EVENT_DETAILS: EventDetail[] = [
  {
    label: "Date",
    value: "Monday, 21 December 2026",
    sublabel: "Christmas Week Candlelight Vigil",
    icon: "calendar",
  },
  {
    label: "Time",
    value: "6:30 PM",
    sublabel: "Evening Carol Service",
    icon: "clock",
  },
  {
    label: "Venue",
    value: "Dharmaloka Hall",
    sublabel: "University of Kelaniya",
    icon: "landmark",
  },
  {
    label: "Chief Guest",
    value: "Rev. Dr. W. P. Roshan Fernando",
    sublabel: "Faculty of Humanities, University of Kelaniya",
    icon: "sparkles",
  },
];

export const ORDER_OF_SERVICE: LiturgyItem[] = [
  {
    numeral: "I",
    title: "Processional & Lighting of the Jerusalem Lanterns",
    description:
      "A hushed sanctuary illuminated by silver candlelight as the choir enters singing Once in Royal David's City.",
    carol: "Once in Royal David's City",
    scripture: "Isaiah 9:2",
  },
  {
    numeral: "II",
    title: "Prophecies of the Ancient City",
    description:
      "Readings from Isaiah and Micah proclaiming the promised King, paired with O Come, O Come, Emmanuel.",
    carol: "O Come, O Come, Emmanuel",
    scripture: "Micah 5:2",
  },
  {
    numeral: "III",
    title: "Anthems of the Choir & Midnight Star",
    description:
      "Sacred polyphony and congregational carols including O Holy Night and Hark! The Herald Angels Sing.",
    carol: "O Holy Night • Hark! The Herald Angels Sing",
    scripture: "Matthew 2:1–11",
  },
  {
    numeral: "IV",
    title: "Salvator Mundi — Candlelight Reflection",
    description:
      "A brief Christmas meditation followed by the passing of the flame during Silent Night, Holy Night.",
    carol: "Silent Night, Holy Night",
    scripture: "Luke 2:8–14",
  },
  {
    numeral: "V",
    title: "Royal Benediction & Winter Fellowship",
    description:
      "Joyful recessional with Joy to the World and warm seasonal refreshments in the courtyard afterwards.",
    carol: "Joy to the World",
    scripture: "John 1:1–14",
  },
];

export interface CarolNote {
  /** Melody frequency in Hz (0 = rest) */
  melody: number;
  /** Duration in seconds */
  dur: number;
  /** Optional warm pad chord frequencies */
  chord?: number[];
  /** Optional soft harp bass note */
  bass?: number;
}

export type CarolInstrumentStyle =
  | "celesta"
  | "bells"
  | "musicbox"
  | "organ"
  | "strings";

export interface CarolTrack {
  id: string;
  title: string;
  composer: string;
  style: CarolInstrumentStyle;
  notes: CarolNote[];
}

// Note frequencies reference (C4 = 261.63)
const N = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

export const CAROL_TRACKS: CarolTrack[] = [
  {
    id: "silent-night",
    title: "Silent Night, Holy Night",
    composer: "Franz Xaver Gruber",
    style: "celesta",
    notes: [
      // Silent night, holy night
      { melody: N.G4, dur: 0.9, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.A4, dur: 0.32 },
      { melody: N.G4, dur: 0.6 },
      { melody: N.E4, dur: 1.4, bass: N.G3 },
      // All is calm, all is bright
      { melody: N.G4, dur: 0.9, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.A4, dur: 0.32 },
      { melody: N.G4, dur: 0.6 },
      { melody: N.E4, dur: 1.4, bass: N.G3 },
      // Round yon virgin...
      { melody: N.D5, dur: 1.1, chord: [N.G3, N.B3, N.D4, N.F4], bass: N.G3 },
      { melody: N.D5, dur: 0.55 },
      { melody: N.B4, dur: 1.4, bass: N.D3 },
      // Mother and child
      { melody: N.C5, dur: 1.1, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.C5, dur: 0.55 },
      { melody: N.G4, dur: 1.4, bass: N.E3 },
      // Holy infant so tender and mild
      { melody: N.A4, dur: 1.0, chord: [N.F3, N.A3, N.C4, N.F4], bass: N.F3 },
      { melody: N.A4, dur: 0.55 },
      { melody: N.C5, dur: 0.9 },
      { melody: N.B4, dur: 0.32 },
      { melody: N.A4, dur: 0.6 },
      { melody: N.G4, dur: 0.9, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.A4, dur: 0.32 },
      { melody: N.G4, dur: 0.6 },
      { melody: N.E4, dur: 1.45, bass: N.G3 },
      // Sleep in heavenly peace
      { melody: N.D5, dur: 1.05, chord: [N.G3, N.B3, N.D4, N.F4], bass: N.G3 },
      { melody: N.D5, dur: 0.52 },
      { melody: N.F5, dur: 0.9 },
      { melody: N.D5, dur: 0.38 },
      { melody: N.B4, dur: 0.6 },
      { melody: N.C5, dur: 1.35, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.E5, dur: 1.5, bass: N.G3 },
      // Sleep in heavenly peace
      { melody: N.C5, dur: 0.8, chord: [N.C3, N.E3, N.G3, N.C4], bass: N.C3 },
      { melody: N.G4, dur: 0.48 },
      { melody: N.E4, dur: 0.6 },
      { melody: N.G4, dur: 0.9, chord: [N.G3, N.B3, N.D4, N.F4], bass: N.G3 },
      { melody: N.F4, dur: 0.42 },
      { melody: N.D4, dur: 0.6 },
      { melody: N.C4, dur: 1.9, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
    ],
  },
  {
    id: "jingle-bells",
    title: "Jingle Bells",
    composer: "James Lord Pierpont",
    style: "bells",
    notes: [
      // Jingle bells, jingle bells
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.68, bass: N.G3 },
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.68, bass: N.G3 },
      // Jingle all the way
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.G5, dur: 0.34 },
      { melody: N.C5, dur: 0.48, bass: N.E3 },
      { melody: N.D5, dur: 0.2 },
      { melody: N.E5, dur: 1.15, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      // Oh what fun it is to ride
      { melody: N.F5, dur: 0.34, chord: [N.F3, N.A3, N.C4], bass: N.F3 },
      { melody: N.F5, dur: 0.34 },
      { melody: N.F5, dur: 0.48 },
      { melody: N.F5, dur: 0.22 },
      { melody: N.F5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.18 },
      { melody: N.E5, dur: 0.18 },
      // In a one-horse open sleigh!
      { melody: N.E5, dur: 0.34, chord: [N.G3, N.B3, N.D4], bass: N.G3 },
      { melody: N.D5, dur: 0.34 },
      { melody: N.D5, dur: 0.34 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.D5, dur: 0.68, bass: N.D3 },
      { melody: N.G5, dur: 0.72, chord: [N.G3, N.B3, N.D4], bass: N.G3 },
      // Second chorus ending
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.68, bass: N.G3 },
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.68, bass: N.G3 },
      { melody: N.E5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.G5, dur: 0.34 },
      { melody: N.C5, dur: 0.48, bass: N.E3 },
      { melody: N.D5, dur: 0.2 },
      { melody: N.E5, dur: 1.05, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.F5, dur: 0.34, chord: [N.F3, N.A3, N.C4], bass: N.F3 },
      { melody: N.F5, dur: 0.34 },
      { melody: N.F5, dur: 0.48 },
      { melody: N.F5, dur: 0.22 },
      { melody: N.F5, dur: 0.34, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.E5, dur: 0.34 },
      { melody: N.G5, dur: 0.34, chord: [N.G3, N.B3, N.D4], bass: N.G3 },
      { melody: N.G5, dur: 0.34 },
      { melody: N.F5, dur: 0.34 },
      { melody: N.D5, dur: 0.34 },
      { melody: N.C5, dur: 1.35, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
    ],
  },
  {
    id: "we-wish-you",
    title: "We Wish You a Merry Christmas",
    composer: "Traditional English Carol",
    style: "musicbox",
    notes: [
      // We wish you a Merry Christmas
      { melody: N.G4, dur: 0.38 },
      { melody: N.C5, dur: 0.42, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.C5, dur: 0.22 },
      { melody: N.D5, dur: 0.22 },
      { melody: N.C5, dur: 0.22 },
      { melody: N.B4, dur: 0.22 },
      { melody: N.A4, dur: 0.44, chord: [N.F3, N.A3, N.C4], bass: N.F3 },
      { melody: N.A4, dur: 0.44 },
      // We wish you a Merry Christmas
      { melody: N.A4, dur: 0.38 },
      { melody: N.D5, dur: 0.42, chord: [N.D3, N.A3, N.D4], bass: N.D3 },
      { melody: N.D5, dur: 0.22 },
      { melody: N.E5, dur: 0.22 },
      { melody: N.D5, dur: 0.22 },
      { melody: N.C5, dur: 0.22 },
      { melody: N.B4, dur: 0.44, chord: [N.G3, N.B3, N.D4], bass: N.G3 },
      { melody: N.G4, dur: 0.44 },
      // We wish you a Merry Christmas
      { melody: N.G4, dur: 0.38 },
      { melody: N.E5, dur: 0.42, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
      { melody: N.E5, dur: 0.22 },
      { melody: N.F5, dur: 0.22 },
      { melody: N.E5, dur: 0.22 },
      { melody: N.D5, dur: 0.22 },
      { melody: N.C5, dur: 0.44, chord: [N.A3, N.C4, N.E4], bass: N.A3 },
      { melody: N.A4, dur: 0.44 },
      // And a Happy New Year!
      { melody: N.G4, dur: 0.22 },
      { melody: N.G4, dur: 0.22 },
      { melody: N.A4, dur: 0.44, chord: [N.F3, N.A3, N.C4], bass: N.F3 },
      { melody: N.D5, dur: 0.44, chord: [N.G3, N.B3, N.D4], bass: N.G3 },
      { melody: N.B4, dur: 0.44 },
      { melody: N.C5, dur: 1.25, chord: [N.C4, N.E4, N.G4], bass: N.C3 },
    ],
  },
  {
    id: "o-come-all-ye-faithful",
    title: "O Come, All Ye Faithful",
    composer: "John Francis Wade",
    style: "organ",
    notes: [
      { melody: N.G4, dur: 0.58, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.G4, dur: 1.02 },
      { melody: N.D4, dur: 0.58, bass: N.D3 },
      { melody: N.G4, dur: 0.58 },
      { melody: N.A4, dur: 1.0, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3 },
      { melody: N.D4, dur: 1.0 },
      { melody: N.B4, dur: 0.58, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.A4, dur: 0.58 },
      { melody: N.B4, dur: 0.58 },
      { melody: N.C5, dur: 0.58, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.B4, dur: 1.0, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.A4, dur: 0.85, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3 },
      { melody: N.G4, dur: 0.58, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.G4, dur: 1.0 },
      { melody: N.Fs4, dur: 0.58, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3 },
      { melody: N.E4, dur: 0.58 },
      { melody: N.Fs4, dur: 0.58 },
      { melody: N.G4, dur: 0.58, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.A4, dur: 0.58 },
      { melody: N.B4, dur: 0.58 },
      { melody: N.Fs4, dur: 1.05, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3 },
      { melody: N.E4, dur: 0.78 },
      { melody: N.D4, dur: 1.65, chord: [N.D3, N.A3, N.D4, N.Fs4], bass: N.D3 },
    ],
  },
  {
    id: "o-holy-night",
    title: "O Holy Night",
    composer: "Adolphe Adam",
    style: "strings",
    notes: [
      { melody: N.E4, dur: 0.92, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.E4, dur: 0.46 },
      { melody: N.E4, dur: 0.5 },
      { melody: N.G4, dur: 1.0, bass: N.G3 },
      { melody: N.G4, dur: 0.58 },
      { melody: N.A4, dur: 0.58, chord: [N.F3, N.A3, N.C4, N.F4], bass: N.F3 },
      { melody: N.A4, dur: 0.5 },
      { melody: N.F4, dur: 0.5 },
      { melody: N.A4, dur: 0.58 },
      { melody: N.C5, dur: 1.35, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.G4, dur: 0.58, bass: N.G3 },
      { melody: N.G4, dur: 0.5 },
      { melody: N.E4, dur: 0.54 },
      { melody: N.D4, dur: 0.58, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.C4, dur: 1.0, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
      { melody: N.E4, dur: 0.58 },
      { melody: N.F4, dur: 0.58, chord: [N.F3, N.A3, N.C4, N.F4], bass: N.F3 },
      { melody: N.G4, dur: 1.05, chord: [N.G3, N.B3, N.D4, N.G4], bass: N.G3 },
      { melody: N.F4, dur: 0.58 },
      { melody: N.D4, dur: 0.78 },
      { melody: N.C4, dur: 1.8, chord: [N.C3, N.G3, N.C4, N.E4], bass: N.C3 },
    ],
  },
];
