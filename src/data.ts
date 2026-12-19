export const SITE_URL = 'https://mysuru-holidays-travels.vercel.app';
export const BUSINESS = 'Mysuru Holidays Travels';
export const PHONE_DISPLAY = '+91 99029 97007';
const PHONE_DIGITS = '919902997007';
export const PHONE_TEL = `tel:+${PHONE_DIGITS}`;

/** WhatsApp deep link; encodeURIComponent escapes spaces, newlines and punctuation. */
export function wa(message: string): string {
  return `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function inr(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}

export function enquireMessage(trip: string): string {
  return `Hello ${BUSINESS}, I would like to enquire about ${trip}. Please confirm availability and the total fare, including any additional charges.`;
}

export interface Photo {
  src: string;
  /** Responsive candidates, e.g. '/images/airport-small.webp 768w, /images/airport.webp 1536w'. Local photos only. */
  srcSet?: string;
  /** Default sizes hint for srcSet; components may override per layout. Local photos only. */
  sizes?: string;
  /** Intrinsic width of the image in src. */
  width: number;
  /** Intrinsic height of the image in src, when known (local photos: 1024). */
  height?: number;
  alt: string;
  caption: string;
  /** Wikimedia Commons file page for attribution; empty string for local photos (no attribution link to render). */
  filePage: string;
  /** True for AI-generated illustrative scenes served from public/images/ — never an actual/operator photo. */
  local?: boolean;
  /** Gallery rendering: posters/collages use contain so text is not cropped. */
  fit?: 'cover' | 'contain';
}

/**
 * Local AI-generated illustrative scene from public/images/ (1536x1024, plus a
 * 768x512 '-small' variant). Alt/caption must say 'illustrative' — these are
 * not photographs of the place, the operator's fleet, or any real vehicle.
 */
function localPhoto(slug: string, alt: string, caption: string): Photo {
  return {
    src: `/images/${slug}.webp`,
    srcSet: `/images/${slug}-small.webp 768w, /images/${slug}.webp 1536w`,
    sizes: '(max-width: 768px) 100vw, 1536px',
    width: 1536,
    height: 1024,
    alt,
    caption,
    filePage: '',
    local: true,
  };
}

export const photos = {
  airport: localPhoto(
    'airport',
    'Illustrative AI-generated scene of a cab at an airport terminal in Bangalore',
    'Bangalore airport cab (illustrative scene)',
  ),
  airportPoster: localPhoto(
    'airport-poster',
    'Illustrative AI-generated scene of a cab at an airport terminal in Bangalore',
    'Bangalore airport cab (illustrative scene)',
  ),
  bangaloreLocal: localPhoto(
    'bangalore-local',
    'Illustrative AI-generated scene of a cab near Vidhana Soudha, Bangalore',
    'Bangalore local packages (illustrative scene)',
  ),
} satisfies Record<string, Photo>;

/** Client-supplied destination photos/posters (WhatsApp, Dec 2026), decoded at build time from .assets-b64/ into public/images/client/. */
function clientPhoto(file: string, width: number, height: number, caption: string, fit: 'cover' | 'contain'): Photo {
  return { src: `/images/client/${file}`, width, height, alt: caption, caption, filePage: '', local: true, fit };
}
export const clientGalleries: Record<string, Photo[]> = {

  'chitradurga': [
    clientPhoto('chitradurga-4.webp', 986, 592, "Fort gate and stone walls, Chitradurga", 'cover'),
    clientPhoto('chitradurga-5.webp', 965, 755, "Chitradurga entrance", 'cover'),
    clientPhoto('chitradurga-6.webp', 978, 650, "Fort bastion among boulders, Chitradurga", 'cover'),
    clientPhoto('chitradurga-7.webp', 963, 683, "Stone steps inside the fort, Chitradurga", 'cover'),
    clientPhoto('chitradurga-8.webp', 931, 608, "Lake and fort walls, Chitradurga", 'cover'),
    clientPhoto('chitradurga-9.webp', 870, 1173, "Path to the fort, Chitradurga", 'cover'),
    clientPhoto('chitradurga-12.webp', 991, 767, "Chitradurga Fort hill", 'cover'),
  ],
  'hampi': [
    clientPhoto('hampi-1.webp', 1000, 972, "Coracle on the Tungabhadra, Hampi", 'cover'),
    clientPhoto('hampi-4.webp', 1000, 747, "Carved temple wall, Hampi", 'cover'),
    clientPhoto('hampi-6.webp', 945, 768, "Lotus Mahal courtyard side, Hampi", 'cover'),
    clientPhoto('hampi-8.webp', 1000, 731, "Stepped tank, Hampi", 'cover'),
    clientPhoto('hampi-10.webp', 840, 1114, "Lakshmi Narasimha, Hampi", 'cover'),
    clientPhoto('hampi-11.webp', 995, 695, "Sasivekalu Ganesha side, Hampi", 'cover'),
    clientPhoto('hampi-12.webp', 985, 644, "Elephant stables, Hampi", 'cover'),
    clientPhoto('hampi-14.webp', 948, 666, "Stone chariot, Vittala Temple, Hampi", 'cover'),
  ],
  'murudeshwara-yana-jog-mirjan': [
    clientPhoto('murudeshwara-yana-jog-1.webp', 976, 1135, "Murudeshwara temple gopuram and Shiva statue", 'cover'),
    clientPhoto('murudeshwara-yana-jog-2.webp', 938, 1199, "Shiva statue, Murudeshwara", 'cover'),
    clientPhoto('murudeshwara-yana-jog-3.webp', 951, 1177, "Yana rocks", 'cover'),
    clientPhoto('murudeshwara-yana-jog-4.webp', 646, 1207, "Path to the Yana rocks", 'cover'),
    clientPhoto('murudeshwara-yana-jog-5.webp', 943, 692, "Mangrove boardwalk on the coast", 'cover'),
    clientPhoto('murudeshwara-yana-jog-6.webp', 980, 737, "Moss-covered steps, Mirjan Fort", 'cover'),
    clientPhoto('murudeshwara-yana-jog-7.webp', 993, 661, "Mirjan Fort walls", 'cover'),
    clientPhoto('murudeshwara-yana-jog-8.webp', 676, 1151, "Mirjan Fort wall and green surroundings", 'cover'),
    clientPhoto('murudeshwara-yana-jog-9.webp', 1000, 545, "Mirjan Fort from above", 'cover'),
    clientPhoto('murudeshwara-yana-jog-10.webp', 994, 616, "Scuba diving on the coast", 'cover'),
    clientPhoto('murudeshwara-yana-jog-11.webp', 979, 602, "Banana boat ride", 'cover'),
    clientPhoto('murudeshwara-yana-jog-12.webp', 961, 659, "Parasailing", 'cover'),
    clientPhoto('murudeshwara-yana-jog-14.webp', 907, 720, "Jog Falls", 'cover'),
  ],
  'lepakshi': [
    clientPhoto('lepakshi-1.webp', 919, 549, "Naga Linga, Lepakshi temple", 'cover'),
    clientPhoto('lepakshi-2.webp', 938, 682, "Big Nandi, Lepakshi", 'cover'),
    clientPhoto('lepakshi-4.webp', 1000, 999, "Ganesha carving, Lepakshi temple", 'cover'),
    clientPhoto('lepakshi-5.webp', 990, 700, "Veerabhadra Temple, Lepakshi", 'cover'),
    clientPhoto('lepakshi-6.webp', 971, 777, "Kalyan Mantapa pillars, Lepakshi", 'cover'),
    clientPhoto('lepakshi-7.webp', 773, 1000, "Temple gopuram through the arch, Lepakshi", 'cover'),
    clientPhoto('lepakshi-8.webp', 973, 717, "Temple pillars and water, Lepakshi", 'cover'),
    clientPhoto('lepakshi-10.webp', 729, 1000, "Jatayu statue near Lepakshi", 'cover'),
  ],
  'rameshwaram-dhanushkodi': [
    clientPhoto('rameshwaram-1.webp', 1000, 708, "Pamban Bridge, Rameshwaram", 'cover'),
    clientPhoto('rameshwaram-2.webp', 898, 1192, "Dhanushkodi road and sea", 'cover'),
    clientPhoto('rameshwaram-3.webp', 1000, 516, "Ramanathaswamy Temple corridor, Rameshwaram", 'cover'),
    clientPhoto('rameshwaram-4.webp', 893, 1183, "Dhanushkodi church ruins", 'cover'),
    clientPhoto('rameshwaram-5.webp', 940, 1141, "Ramanathaswamy Temple deity, Rameshwaram", 'cover'),
  ],
};

export const VEHICLES = ['Sedan', 'Maruti Ertiga', 'Innova Crysta', 'Tempo Traveller'] as const;

export const airportPrices = [
  { vehicle: 'Sedan', price: 1500 },
  { vehicle: 'Maruti Ertiga', price: 2500 },
  { vehicle: 'Innova Crysta', price: 3000 },
];

export const localSlabs = [
  {
    vehicle: 'Sedan',
    rows: [
      { slab: '4 hours / 40 km', price: 1300 },
      { slab: '6 hours / 60 km', price: 1900 },
      { slab: '8 hours / 80 km', price: 2300 },
    ],
    extra: 'Extra km ₹20, extra hour ₹200',
  },
  {
    vehicle: 'Maruti Ertiga',
    rows: [
      { slab: '4 hours / 40 km', price: 1900 },
      { slab: '6 hours / 60 km', price: 2300 },
      { slab: '8 hours / 80 km', price: 3000 },
    ],
    extra: 'Extra km ₹20, extra hour ₹250',
  },
  {
    vehicle: 'Innova Crysta',
    rows: [{ slab: '8 hours / 80 km', price: 4000 }],
    extra: 'Extra km and extra hour charges: ask on WhatsApp',
  },
];

/** 2–10 day vehicle hire, destination not fixed. Driver bata, toll and parking separate. */
export const hireTable: { days: number; prices: number[] }[] = [
  { days: 2, prices: [7200, 9600, 10800, 13200] },
  { days: 3, prices: [10800, 14400, 16200, 19800] },
  { days: 4, prices: [14400, 19200, 21600, 26400] },
  { days: 5, prices: [18000, 24000, 27000, 33000] },
  { days: 6, prices: [21600, 28800, 32400, 39600] },
  { days: 7, prices: [25200, 33600, 37800, 46200] },
  { days: 8, prices: [28800, 38400, 43200, 52800] },
  { days: 9, prices: [32400, 43200, 48600, 59400] },
  { days: 10, prices: [36000, 48000, 54000, 66000] },
];

export interface PackageInfo {
  slug: string;
  name: string;
  heading: string;
  subtitle?: string;
  start: string;
  summary: string;
  charges: string;
  duration: string;
  tripLength: 'Day trips' | 'Multi-day';
  photo: Photo;
  fromPrice?: number;
  priceNote: string;
  places?: string[];
  cardPlaces?: string[];
  priceRows?: { vehicle: string; options: { label: string; price: number }[] }[];
  note: string;
}

export const packages: PackageInfo[] = [
  {
    slug: 'rameshwaram-dhanushkodi',
    name: 'Rameshwaram and Dhanushkodi round trip from Bangalore',
    heading: 'Rameshwaram and Dhanushkodi round trip from Bangalore',
    start: 'Bangalore',
    summary: 'Rameshwaram and Dhanushkodi round trip by cab. Send your travel date, pickup point and group size on WhatsApp for the fare.',
    charges: 'Fare on enquiry. Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: 'Round trip, days confirmed on WhatsApp',
    tripLength: 'Multi-day',
    photo: clientGalleries['rameshwaram-dhanushkodi'][0],
    priceNote: 'Fare on enquiry. Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Ramanathaswamy Temple', 'Dhanushkodi', 'Pamban Bridge', 'Agni Theertham side'],
    cardPlaces: ['Ramanathaswamy Temple', 'Dhanushkodi', 'Pamban Bridge'],
    note: 'Share your travel date, pickup point and group size on WhatsApp. Days, route and fare are confirmed there.',
  },
  {
    slug: 'lepakshi',
    name: 'Lepakshi temple one-day trip from Bangalore',
    heading: 'Lepakshi temple one-day trip from Bangalore',
    start: 'Bangalore',
    summary: 'Bangalore to Lepakshi temple one-day trip by cab, priced by vehicle. Toll and parking separate.',
    charges: 'Toll and parking (TP) separate for every vehicle price below.',
    duration: 'One day, Bangalore to Bangalore',
    tripLength: 'Day trips',
    photo: clientGalleries['lepakshi'][1],
    fromPrice: 5000,
    priceNote: 'Toll and parking separate. Confirm pickup point and total fare on WhatsApp.',
    places: ['Lepakshi Veerabhadra Temple', 'Big Nandi', 'Hanging pillar', 'Kalyan Mantapa', 'Naga Linga', 'Jatayu statue side'],
    cardPlaces: ['Veerabhadra Temple', 'Big Nandi', 'Hanging pillar'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: 'One day — TP separate', price: 5000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: 'One day — TP separate', price: 7499 }] },
      { vehicle: 'Innova Crysta', options: [{ label: 'One day — TP separate', price: 9499 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: 'One day — TP separate', price: 11000 }] },
    ],
    note: 'Prices as shared: Sedan ₹5,000, Maruti Ertiga ₹7,499, Innova Crysta ₹9,499, Tempo Traveller ₹11,000, toll and parking separate. Share your travel date, pickup point and group size on WhatsApp to book.',
  },
  {
    slug: 'murudeshwara-yana-jog-mirjan',
    name: 'Murudeshwara, Yana, Jog Falls and Mirjan Fort round trip from Bangalore',
    heading: 'Murudeshwara, Yana, Jog Falls and Mirjan Fort round trip from Bangalore',
    start: 'Bangalore',
    summary: 'Bangalore to Bangalore round trip covering Murudeshwara, the Yana rocks, Jog Falls and Mirjan Fort. Send your travel date, pickup point and group size on WhatsApp for the fare.',
    charges: 'Fare on enquiry. Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: 'Bangalore to Bangalore round trip, days confirmed on WhatsApp',
    tripLength: 'Multi-day',
    photo: clientGalleries['murudeshwara-yana-jog-mirjan'][0],
    priceNote: 'Fare on enquiry. Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Murudeshwara', 'Yana', 'Jog Falls', 'Mirjan Fort'],
    cardPlaces: ['Murudeshwara', 'Yana', 'Jog Falls', 'Mirjan Fort'],
    note: 'Share your travel date, pickup point and group size on WhatsApp. Days, route and fare are confirmed there. Water activities shown in the photos are subject to availability; ask what is included when you enquire.',
  },
  {
    slug: 'hampi',
    name: 'Hampi cab package from Bangalore',
    heading: 'Hampi cab package from Bangalore',
    start: 'Bangalore',
    summary: 'Hampi historical temple tour package, 3 days by cab from Bangalore, priced by vehicle.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: '3 days',
    tripLength: 'Multi-day',
    photo: clientGalleries['hampi'][7],
    fromPrice: 15000,
    priceNote: '3 days. Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Virupaksha Temple', 'Vittala Temple and stone chariot', 'Lotus Mahal', 'Hazara Rama Temple', 'Matanga Hill', 'Tungabhadra river side', 'Badavilinga Gudi', 'Elephant stables'],
    cardPlaces: ['Virupaksha Temple', 'Stone chariot', 'Lotus Mahal', 'Hazara Rama Temple'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 15000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 18500 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 21000 }] },
    ],
    note: 'Prices as shared: Sedan ₹15,000, Maruti Ertiga ₹18,500, Innova Crysta ₹21,000 for 3 days. Confirm toll, parking, driver bata, route and total fare on WhatsApp.',
  },
  {
    slug: 'chitradurga',
    name: 'Chitradurga cab package from Bangalore',
    heading: 'Chitradurga cab package from Bangalore',
    start: 'Bangalore',
    summary: 'Chitradurga tourism place trip by cab. Prices as shared by us: Sedan 8000, Maruti Ertiga two days 9500, Innova Crysta 12500. Please confirm the trip days for each vehicle when you book.',
    charges: 'Toll and parking separate. Please confirm the trip days for each vehicle price on WhatsApp.',
    duration: 'Days to confirm on WhatsApp (Ertiga price shared for two days)',
    tripLength: 'Multi-day',
    photo: clientGalleries['chitradurga'][6],
    fromPrice: 8000,
    priceNote: 'Toll and parking separate. Please confirm the trip days for each vehicle price on WhatsApp.',
    places: ['Chitradurga Fort', 'Fort gates and stone walls', 'Temple side', 'Rock passages and viewpoints'],
    cardPlaces: ['Chitradurga Fort', 'Stone walls', 'Temple side'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: 'Package — confirm days', price: 8000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: 'Two days', price: 9500 }] },
      { vehicle: 'Innova Crysta', options: [{ label: 'Package — confirm days', price: 12500 }] },
    ],
    note: 'Prices as shared: Sedan 8000, Maruti Ertiga two days 9500, Innova Crysta 12500, toll and parking separate. Confirm days, route and total fare on WhatsApp before booking.',
  },
];


export const fleet = [
  {
    vehicle: 'Sedan',
    use: 'Airport drops, city running and couples or a small family on a day trip.',
    airport: 1500,
    local8h: 2300,
    hirePerDay: 3600,
  },
  {
    vehicle: 'Maruti Ertiga',
    use: 'Families who want the extra row of seats without paying Innova rates.',
    airport: 2500,
    local8h: 3000,
    hirePerDay: 4800,
  },
  {
    vehicle: 'Innova Crysta',
    use: 'Longer drives: Hampi, Murudeshwara, Rameshwaram and multi-day hire.',
    airport: 3000,
    local8h: 4000,
    hirePerDay: 5400,
  },
  {
    vehicle: 'Tempo Traveller',
    use: 'Group tours, family groups and pilgrimage trips where everyone rides together.',
    airport: null,
    local8h: null,
    hirePerDay: 6600,
  },
];

export const faqs = [
  {
    q: 'Are toll and parking included in the package price?',
    a: 'For Lepakshi, Chitradurga and Hampi, toll and parking are separate or to confirm as stated on each package page. Murudeshwara-Yana-Jog Falls-Mirjan Fort and Rameshwaram-Dhanushkodi are priced on enquiry. Confirm toll, parking and driver bata on WhatsApp so the total is clear before you book.',
  },
  {
    q: 'What is driver bata, and is it extra?',
    a: 'Driver bata is the driver allowance for food and stay on multi-day trips. On the 2 to 10 day vehicle hire it is charged separate from the vehicle price. Ask for the bata amount for your trip when you enquire, so the full cost is clear before you start.',
  },
  {
    q: 'Where do package trips start?',
    a: 'The five tour packages on this site are Rameshwaram-Dhanushkodi, Lepakshi, Murudeshwara-Yana-Jog Falls-Mirjan Fort, Hampi and Chitradurga, starting from Bangalore. Local packages are available in Bangalore and Mysore. Mention your pickup location in your message.',
  },
  {
    q: 'How do I book?',
    a: `Call or message ${PHONE_DISPLAY} on WhatsApp with the trip, your travel date, pickup location and how many people are travelling. The vehicle and total fare are confirmed in that conversation. Once the fare is agreed, you can pay by UPI using the QR on the contact page and send the UTR number on WhatsApp.`,
  },
  {
    q: 'What does the Bangalore airport cab cost?',
    a: `Airport pickup and drop is ${inr(airportPrices[0].price)} by Sedan, ${inr(airportPrices[1].price)} by Maruti Ertiga and ${inr(airportPrices[2].price)} by Innova Crysta, per vehicle. A Tempo Traveller airport fare is given on enquiry. Share your flight time, terminal and pickup or drop location on WhatsApp to check availability.`,
  },
  {
    q: 'What are the local package fares?',
    a: `Local packages are 4 hours / 40 km, 6 hours / 60 km and 8 hours / 80 km, starting from ${inr(localSlabs[0].rows[0].price)} for a Sedan. Extra kilometres and extra hours are charged at the rates shown with each vehicle on the local packages page. Innova Crysta is listed for 8 hours / 80 km; ask on WhatsApp for other Innova Crysta packages and its extra charges.`,
  },
  {
    q: 'Which vehicle should a family or group take?',
    a: 'A Sedan suits a couple or a small family. Families who want more room often take the Maruti Ertiga. The Innova Crysta suits hill roads and long days, and groups travelling together take the Tempo Traveller. Tell us your group size and we will confirm which vehicle fits.',
  },
];

