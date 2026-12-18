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
