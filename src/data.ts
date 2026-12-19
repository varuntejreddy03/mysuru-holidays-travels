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
  /** Responsive candidates, e.g. '/images/goa-beach-small.webp 768w, /images/goa-beach.webp 1536w'. Local photos only. */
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

const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb';
const C = 'https://commons.wikimedia.org/wiki/File:';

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
  mysorePalace: localPhoto(
    'mysore-palace',
    'Illustrative AI-generated scene of Mysore Palace, Mysore',
    'Mysore Palace (illustrative scene)',
  ),
  airport: localPhoto(
    'airport',
    'Illustrative AI-generated scene of a cab at an airport terminal in Bangalore',
    'Bangalore airport cab (illustrative scene)',
  ),
  vidhanaSoudha: localPhoto(
    'bangalore-local',
    'Illustrative AI-generated scene of a cab near Vidhana Soudha, Bangalore',
    'Vidhana Soudha, Bangalore (illustrative scene)',
  ),
  bangalore: localPhoto(
    'bangalore-local',
    'Illustrative AI-generated scene of a cab near Vidhana Soudha, Bangalore',
    'Bangalore (illustrative scene)',
  ),
  chamundi: {
    src: `${W}/d/d1/Chamundeshwari_Temple_Mysore.jpg/960px-Chamundeshwari_Temple_Mysore.jpg`,
    width: 960,
    alt: 'Chamundeshwari Temple gopuram on Chamundi Hills, Mysore',
    caption: 'Chamundeshwari Temple, Chamundi Hills',
    filePage: `${C}Chamundeshwari_Temple_Mysore.jpg`,
  },
  abbeyFalls: localPhoto(
    'coorg-coffee',
    'Illustrative AI-generated scene of a coffee estate in Coorg',
    'Coffee estate, Coorg (illustrative scene)',
  ),
  mullayanagiri: localPhoto(
    'chikmagalur-hills',
    'Illustrative AI-generated scene of green hills near Chikmagalur',
    'Chikmagalur hills (illustrative scene)',
  ),
  goa: localPhoto(
    'goa-beach',
    'Illustrative AI-generated scene of a beach in Goa',
    'Goa beach (illustrative scene)',
  ),
  nandiHills: localPhoto(
    'nandi-hills',
    'Illustrative AI-generated scene of sunrise over Nandi Hills near Bangalore',
    'Nandi Hills (illustrative scene)',
  ),
  gaganachukki: localPhoto(
    'mysore-waterfalls',
    'Illustrative AI-generated scene of waterfalls near Mysore',
    'Waterfalls near Mysore (illustrative scene)',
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
  pondicherry: {
    src: `${W}/8/82/Beach_Promenade%2C_Pondicherry%2C_India.jpg/960px-Beach_Promenade%2C_Pondicherry%2C_India.jpg`,
    width: 960,
    alt: 'Beach promenade in Pondicherry',
    caption: 'Promenade Beach, Pondicherry',
    filePage: `${C}Beach_Promenade,_Pondicherry,_India.jpg`,
  },
  tirupati: {
    src: `${W}/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg`,
    width: 960,
    alt: 'Tirumala temple at Tirupati, Andhra Pradesh',
    caption: 'Tirumala, Tirupati',
    filePage: `${C}Tirumala_090615.jpg`,
  },
  rameshwaram: {
    src: `${W}/9/9f/Ramanathaswamy_Temple_01.jpg/1280px-Ramanathaswamy_Temple_01.jpg`,
    width: 1280,
    alt: 'Ramanathaswamy Temple, Rameshwaram',
    caption: 'Ramanathaswamy Temple, Rameshwaram',
    filePage: `${C}Ramanathaswamy_Temple_01.jpg`,
  },
  kedarnath: {
    src: `${W}/e/ec/Kedarnath_2.jpg/1280px-Kedarnath_2.jpg`,
    width: 1280,
    alt: 'Kedarnath temple with Himalayan peaks behind',
    caption: 'Kedarnath',
    filePage: `${C}Kedarnath_2.jpg`,
  },
  badami: {
    src: `${W}/2/26/Badami.JPG/1280px-Badami.JPG`,
    width: 1280,
    alt: 'Badami cave temples above Agastya lake',
    caption: 'Badami',
    filePage: `${C}Badami.JPG`,
  },
  chitradurga: {
    src: `${W}/b/bb/Chitradurga_fort_Image_%287%29%2C_Karnataka%2C_India.jpg/1280px-Chitradurga_fort_Image_%287%29%2C_Karnataka%2C_India.jpg`,
    width: 1280,
    alt: 'Chitradurga fort walls and boulders',
    caption: 'Chitradurga Fort',
    filePage: `${C}Chitradurga_fort_Image_(7),_Karnataka,_India.jpg`,
  },
  karwar: {
    src: `${W}/9/9d/Karwar_Beach.jpg/960px-Karwar_Beach.jpg`,
    width: 960,
    alt: 'Karwar beach on the north Karnataka coast',
    caption: 'Karwar',
    filePage: `${C}Karwar_Beach.jpg`,
  },
  gokarna: {
    src: `${W}/2/2a/Om_beach_Gokarna.JPG/1280px-Om_beach_Gokarna.JPG`,
    width: 1280,
    alt: 'Om Beach at Gokarna',
    caption: 'Om Beach, Gokarna',
    filePage: `${C}Om_beach_Gokarna.JPG`,
  },
  murudeshwara: {
    src: `${W}/a/ab/Murudeshwara_Temple%2CUttar_Karnataka.jpg/960px-Murudeshwara_Temple%2CUttar_Karnataka.jpg`,
    width: 960,
    alt: 'Murudeshwara temple gopuram on the Karnataka coast',
    caption: 'Murudeshwara',
    filePage: `${C}Murudeshwara_Temple,Uttar_Karnataka.jpg`,
  },
  lepakshi: {
    src: `${W}/1/19/Kalyan_Mantap_Lepakshi.JPG/960px-Kalyan_Mantap_Lepakshi.JPG`,
    width: 960,
    alt: 'Kalyan Mantap pillars at Lepakshi temple',
    caption: 'Lepakshi',
    filePage: `${C}Kalyan_Mantap_Lepakshi.JPG`,
  },
  arunachala: {
    src: `${W}/6/68/Arunachala_morning.jpg/1280px-Arunachala_morning.jpg`,
    width: 1280,
    alt: 'Arunachala hill at Tiruvannamalai in the morning',
    caption: 'Arunachala, Tiruvannamalai',
    filePage: `${C}Arunachala_morning.jpg`,
  },
  ooty: {
    src: `${W}/e/e2/Ooty_Lake.jpg/960px-Ooty_Lake.jpg`,
    width: 960,
    alt: 'Ooty Lake with boats',
    caption: 'Ooty Lake',
    filePage: `${C}Ooty_Lake.jpg`,
  },
  jogFalls: {
    src: `${W}/f/f5/Jog_Falls_05092016.jpg/1280px-Jog_Falls_05092016.jpg`,
    width: 1280,
    alt: 'Jog Falls near Shimoga',
    caption: 'Jog Falls, Shimoga side',
    filePage: `${C}Jog_Falls_05092016.jpg`,
  },
  dharmasthala: {
    src: `${W}/a/a9/Dharmasthala_Temple%2C_Karnataka_%282025%29_04.jpg/1280px-Dharmasthala_Temple%2C_Karnataka_%282025%29_04.jpg`,
    width: 1280,
    alt: 'Dharmasthala temple in Karnataka',
    caption: 'Dharmasthala',
    filePage: `${C}Dharmasthala_Temple,_Karnataka_(2025)_04.jpg`,
  },
  kukke: {
    src: `${W}/4/47/Kukke_Subramanya_Temple_4.jpg/960px-Kukke_Subramanya_Temple_4.jpg`,
    width: 960,
    alt: 'Kukke Subramanya temple in Karnataka',
    caption: 'Kukke Subramanya',
    filePage: `${C}Kukke_Subramanya_Temple_4.jpg`,
  },
  tumakuru: {
    src: `${W}/e/ef/Yoga_Narasimha_Temple_Devarayanadurga.JPG/960px-Yoga_Narasimha_Temple_Devarayanadurga.JPG`,
    width: 960,
    alt: 'Yoga Narasimha Temple at Devarayanadurga, Tumakuru district',
    caption: 'Devarayanadurga, Tumakuru',
    filePage: `${C}Yoga_Narasimha_Temple_Devarayanadurga.JPG`,
  },
} satisfies Record<string, Photo>;

/** Client-supplied destination photos/posters (WhatsApp, Dec 2026), decoded at build time from .assets-b64/ into public/images/client/. */
function clientPhoto(file: string, width: number, height: number, caption: string, fit: 'cover' | 'contain'): Photo {
  return { src: `/images/client/${file}`, width, height, alt: caption, caption, filePage: '', local: true, fit };
}
export const clientGalleries: Record<string, Photo[]> = {
  'one-day-mysore': [
    clientPhoto('one-day-mysore-1.webp', 570, 640, "Chamundeshwari Temple, Chamundi Hills", 'cover'),
  ],
  'dharmasthala-kukke': [
    clientPhoto('dharmasthala-kukke-1.webp', 999, 576, "Dharmasthala temple", 'cover'),
    clientPhoto('dharmasthala-kukke-2.webp', 684, 1138, "Kukke Subramanya temple gopuram", 'cover'),
    clientPhoto('dharmasthala-kukke-3.webp', 1000, 539, "Southadka Ganapathi temple bells", 'cover'),
  ],
  'wayanad': [
    clientPhoto('wayanad-2.webp', 982, 506, "Lake and green hills, Wayanad", 'cover'),
    clientPhoto('wayanad-3.webp', 963, 929, "Glass bridge, Wayanad", 'cover'),
    clientPhoto('wayanad-4.webp', 975, 553, "Boating in Wayanad", 'cover'),
    clientPhoto('wayanad-5.webp', 613, 944, "Edakkal Caves side, Wayanad", 'cover'),
    clientPhoto('wayanad-6.webp', 923, 512, "Bamboo rafting, Wayanad", 'cover'),
  ],
  'nandi-hills-isha': [
    clientPhoto('nandi-hills-isha-1.webp', 701, 1022, "Adiyogi, Isha Foundation", 'cover'),
    clientPhoto('nandi-hills-isha-4.webp', 853, 1089, "Nandi Hills viewpoint", 'cover'),
    clientPhoto('nandi-hills-isha-5.webp', 963, 502, "Clouds over Nandi Hills", 'cover'),
    clientPhoto('nandi-hills-isha-6.webp', 957, 732, "Entrance arch, Nandi Hills side", 'cover'),
  ],
  'shimoga': [
    clientPhoto('shimoga-3.webp', 1000, 601, "Green hills, Shimoga side", 'cover'),
    clientPhoto('shimoga-6.webp', 1000, 544, "Green hills, Shimoga side", 'cover'),
    clientPhoto('shimoga-7.webp', 996, 925, "Viewpoint deck, Shimoga side", 'cover'),
  ],
  'udupi': [
    clientPhoto('udupi-1.webp', 995, 610, "Udupi Sri Krishna Matha", 'cover'),
    clientPhoto('udupi-2.webp', 990, 649, "Kaup lighthouse, Udupi side", 'cover'),
    clientPhoto('udupi-5.webp', 1000, 629, "Rocky beach, Udupi side", 'cover'),
  ],
  'tirupati': [
    clientPhoto('tirupati-1.webp', 1000, 652, "Tirumala temple, Tirupati", 'cover'),
    clientPhoto('tirupati-3.webp', 870, 1109, "Temple gopuram, Tirupati side", 'cover'),
  ],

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
    slug: 'one-day-mysore',
    name: 'One-day Mysore trip from Bangalore',
    heading: 'One-day Mysore trip from Bangalore',
    start: 'Bangalore',
    summary:
      'Srirangapatna on the way in, then Mysore Palace, Chamundi Hills, the zoo and KRS Dam before the drive back to Bangalore.',
    charges: 'Ask which charges are included in the fare for your travel date.',
    duration: '1 day, Bangalore to Bangalore',
    tripLength: 'Day trips',
    photo: clientGalleries['one-day-mysore'][0],
    fromPrice: 3999,
    priceNote: 'Ask which charges are included in the fare for your travel date.',
    places: [
      'Sri Ranganathaswamy Temple, Srirangapatna',
      "Tipu Sultan's Summer Palace",
      'Mysore Palace',
      'Chamundi Hills',
      'Mysore Zoo',
      'Shopping stop',
      'Venugopala Swamy Temple',
      'KRS Dam',
    ],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '1 day', price: 3999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '1 day', price: 5999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '1 day', price: 7999 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '1 day', price: 8499 }] },
    ],
    note: 'Leave Bangalore in the morning, cover Srirangapatna on the way in, and finish at KRS Dam before the drive back. Tell us your pickup point and how many of you are travelling.',
  },
  {
    slug: 'coorg',
    name: 'Coorg cab packages from Bangalore',
    heading: 'Coorg cab packages from Bangalore',
    start: 'Bangalore return; Mysore pickup on enquiry',
    summary:
      'Choose a two-day or three-day Bangalore return trip to Coorg. You arrange your stay separately. The quoted fare covers the vehicle and driver.',
    charges:
      'Fares shown are for the Bangalore return trip. Toll and parking are separate. Ask for the fare for a Mysore pickup.',
    duration: '2 or 3 days, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: photos.abbeyFalls,
    fromPrice: 8000,
    priceNote:
      'Fares shown are for the Bangalore return trip. Toll and parking are separate. Ask for the fare for a Mysore pickup.',
    places: [
      'Golden Temple, Bylakuppe',
      'Nisargadhama',
      'Dubare Elephant Camp',
      'Harangi Dam',
      'Omkareshwara Temple',
      "Raja's Seat",
      'Madikeri Fort',
      'Abbey Falls',
      'Mandalpatti',
      'Talakaveri and Bhagamandala',
    ],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '2 days', price: 8000 }, { label: '3 days', price: 13999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '2 days', price: 10600 }, { label: '3 days', price: 17999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '2 days', price: 11800 }, { label: '3 days', price: 20499 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '2 days', price: 14400 }, { label: '3 days', price: 22000 }] },
    ],
    note: 'The standard trip runs Bangalore to Bangalore. A Mysore pickup may be possible; ask for its fare when you enquire. Stay is arranged by you; the vehicle prices listed for this package are for the vehicle and driver.',
  },
  {
    slug: 'chikmagalur',
    name: 'Chikmagalur cab packages from Bangalore',
    heading: 'Chikmagalur cab packages from Bangalore',
    start: 'Bangalore',
    summary:
      'Shravanabelagola and Belavadi on day 1, the Mullayanagiri and Baba Budangiri side on day 2, and a choice of two routes on day 3.',
    charges: 'Toll and parking are separate from the fare.',
    duration: '3-day itinerary, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: photos.mullayanagiri,
    fromPrice: 8000,
    priceNote: 'Toll and parking are separate from the fare.',
    places: [
      'Day 1: Shravanabelagola, Belavadi Veera Narayana Temple, reach Chikmagalur homestay',
      'Day 2: Mullayanagiri Peak, Seethalayyanagiri, Baba Budangiri, Manikyadhara Falls, Jhari Falls by local jeep, coffee plantation, Hirekolale Lake',
      'Day 3, option A: Bhadra Tiger Reserve safari from Muthodi Gate at 6:30 AM, Kemmanagundi Z Point, Kallathigiri Falls, Amriteshwara Temple at Amruthapura, return to Bengaluru',
      'Day 3, option B: Kemmanagundi Z Point, Hebbe Falls by local jeep, Kallathigiri Falls, Amriteshwara Temple at Amruthapura, return to Bengaluru',
    ],
    cardPlaces: ['Mullayanagiri Peak', 'Baba Budangiri', 'Manikyadhara Falls', 'Coffee plantation', 'Hirekolale Lake'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '2 days', price: 8000 }, { label: '3 days', price: 12000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '2 days', price: 10600 }, { label: '3 days', price: 15900 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '2 days', price: 11800 }, { label: '3 days', price: 17700 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '2 days', price: 14400 }, { label: '3 days', price: 22000 }] },
    ],
    note: 'Pick day 3 option A or B when you enquire. The Jhari Falls and Hebbe Falls stretches are done by local jeep at the spot.',
  },
  {
    slug: 'goa',
    name: 'Goa cab packages from Bangalore',
    heading: 'Goa cab packages from Bangalore',
    start: 'Bangalore',
    summary:
      'Tell us which part of Goa you are staying in and the places you want covered. The route for each day is fixed on WhatsApp before you travel.',
    charges: 'Toll and parking are separate from the fare.',
    duration: '3 or 5 days, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: photos.goa,
    fromPrice: 19500,
    priceNote: 'Toll and parking are separate from the fare.',
    places: [
      'Baga Beach',
      'Calangute Beach',
      'Candolim and Fort Aguada',
      'Anjuna and Vagator',
      'Chapora Fort',
      'Basilica of Bom Jesus, Old Goa',
      'Se Cathedral, Old Goa',
      'Panjim and the Mandovi riverfront',
      'Dudhsagar Falls (season permitting)',
      'Palolem Beach, South Goa',
    ],
    cardPlaces: ['Baga Beach', 'Calangute', 'Fort Aguada', 'Old Goa churches', 'Dudhsagar Falls'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 19500 }, { label: '5 days', price: 27500 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 25500 }, { label: '5 days', price: 33600 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 28500 }, { label: '5 days', price: 40000 }] },
    ],
    note: 'Tell us which part of Goa you are staying in and the places you want covered, and the route for each day is fixed on WhatsApp before you travel.',
  },
  {
    slug: 'ooty',
    name: 'Ooty cab packages from Bangalore',
    heading: 'Ooty cab packages from Bangalore',
    start: 'Bangalore',
    summary:
      'Two-day or three-day Ooty trip covering Doddabetta Peak, the Rose Garden, Ooty Lake, tea and coffee plantations and the Nilgiri toy train side, planned around your stay.',
    charges: 'Toll and parking are separate. Confirm the total fare on WhatsApp.',
    duration: '2 or 3 days, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: photos.ooty,
    fromPrice: 14400,
    priceNote: 'Toll and parking are separate. Confirm the total fare on WhatsApp.',
    places: [
      'Doddabetta Peak',
      'Government Rose Garden',
      'Ooty Lake and boathouse',
      'Botanical Garden',
      'Tea factory and tea/coffee plantation',
      'Nilgiri Mountain Railway toy train (Ooty–Coonoor, tickets on enquiry)',
      'Pykara Lake and Pykara Falls',
      'Pine Forest and Wenlock Downs',
      'Coonoor: Sims Park and Lamb\'s Rock (if days allow)',
      'Ketti Valley viewpoint',
    ],
    cardPlaces: ['Doddabetta Peak', 'Rose Garden', 'Ooty Lake', 'Toy Train', 'Tea plantation'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 14999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 18999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 21999 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '2 days', price: 14400 }, { label: '3 days', price: 22000 }] },
    ],
    note: 'Places covered depend on the number of days and time available; the final list is confirmed on WhatsApp before you travel. Toy train tickets are subject to availability.',
  },
  {
    slug: 'nandi-hills-isha',
    name: 'One-day Nandi Hills and Isha Foundation trip from Bangalore',
    heading: 'One-day Nandi Hills and Isha Foundation trip from Bangalore',
    start: 'Bangalore',
    summary: 'Start early for Nandi Hills, then cover the temples and the museum on the way back.',
    charges: 'Confirm which charges are included when you book on WhatsApp.',
    duration: '1 day round trip from Bangalore',
    tripLength: 'Day trips',
    photo: clientGalleries['nandi-hills-isha'][2],
    fromPrice: 5499,
    priceNote: 'Confirm which charges are included when you book on WhatsApp.',
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '1 day', price: 5499 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '1 day', price: 7999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '1 day', price: 9999 }] },
    ],
    places: [
      'Nandi Hills',
      'Isha Foundation',
      'Basaveshwara Temple',
      'Bhoga Nandeeshwara Temple',
      'Sir M. Visvesvaraya Museum',
      'Sri Ranganathaswamy Temple',
    ],
    note: 'A Bangalore-side day trip. Start early for Nandi Hills, then cover the temples and museum on the way back.',
  },
  {
    slug: 'mysore-waterfalls',
    name: 'Waterfalls day trip from Mysore',
    heading: 'Waterfalls day trip from Mysore',
    subtitle: 'Gaganachukki, Barachukki and Talakadu',
    start: 'Mysore side',
    summary:
      'The Shivanasamudra falls and the temple towns along the Kaveri, instead of the palace and zoo circuit.',
    charges: 'Send your date, pickup point and group size on WhatsApp for a quote.',
    duration: '1 day, Mysore side',
    tripLength: 'Day trips',
    photo: photos.gaganachukki,
    priceNote: 'Send your date, pickup point and group size on WhatsApp for a quote.',
    places: [
      'Gaganachukki Falls',
      'Barachukki Falls',
      'Talakadu',
      'Chennakesava Temple',
      'Ranganathaswamy Temple',
      'Panchalinga Temple',
    ],
    note: 'The second Mysore one-day route: the Shivanasamudra falls and the temple towns along the Kaveri, instead of the palace and zoo circuit.',
  },
  {
    slug: 'wayanad',
    name: 'Wayanad cab package from Bangalore',
    heading: 'Wayanad cab package from Bangalore',
    start: 'Bangalore',
    summary: 'Three-day Wayanad trip by cab from Bangalore. Places and route are confirmed on WhatsApp before you travel.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: '3 days, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: clientGalleries['wayanad'][0],
    fromPrice: 15499,
    priceNote: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Edakkal Caves', 'Pookode Lake', 'Banasura Sagar Dam', 'Soochipara Falls', 'Chembra Peak side', 'Glass bridge side'],
    cardPlaces: ['Edakkal Caves', 'Pookode Lake', 'Banasura Sagar Dam', 'Soochipara Falls'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 15499 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 19499 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 22499 }] },
    ],
    note: 'Tell us your travel date, pickup point and group size. The places covered each day are confirmed on WhatsApp.',
  },
  {
    slug: 'shimoga',
    name: 'Shimoga cab package from Bangalore',
    heading: 'Shimoga cab package from Bangalore',
    start: 'Bangalore',
    summary: 'Three-day Shimoga side trip by cab from Bangalore, with the route confirmed on WhatsApp.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: '3 days, Bangalore to Bangalore',
    tripLength: 'Multi-day',
    photo: clientGalleries['shimoga'][0],
    fromPrice: 13999,
    priceNote: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Jog Falls side', 'Sakrebailu Elephant Camp side', 'Kodachadri side', 'Sigandur side'],
    cardPlaces: ['Jog Falls', 'Kodachadri side', 'Sigandur side'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 13999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 17999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 20999 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '3 days', price: 24499 }] },
    ],
    note: 'Places covered depend on time and road conditions; the final route is confirmed on WhatsApp.',
  },
  {
    slug: 'udupi',
    name: 'Udupi cab package from Bangalore',
    heading: 'Udupi cab package from Bangalore',
    start: 'Bangalore',
    summary: 'Udupi side trip by cab from Bangalore. Send your date on WhatsApp to confirm days and route.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: 'Bangalore to Bangalore, days confirmed on WhatsApp',
    tripLength: 'Multi-day',
    photo: clientGalleries['udupi'][0],
    fromPrice: 13999,
    priceNote: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Udupi Sri Krishna Matha', 'Malpe Beach', 'St Mary Island side', 'Kaup Beach and lighthouse'],
    cardPlaces: ['Sri Krishna Matha', 'Malpe Beach', 'Kaup Beach'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: 'Package', price: 13999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: 'Package', price: 17499 }] },
      { vehicle: 'Innova Crysta', options: [{ label: 'Package', price: 19999 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: 'Package', price: 23999 }] },
    ],
    note: 'Tell us your travel date and group size; days, route and total fare are confirmed on WhatsApp.',
  },
  {
    slug: 'tirupati',
    name: 'Bangalore to Tirupati cab package',
    heading: 'Bangalore to Tirupati cab package',
    start: 'Bangalore',
    summary: 'Bangalore to Tirupati cab package for darshan trips, priced by vehicle.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: 'Bangalore to Tirupati, days confirmed on WhatsApp',
    tripLength: 'Multi-day',
    photo: clientGalleries['tirupati'][0],
    fromPrice: 10999,
    priceNote: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Tirumala', 'Tirupati town temples', 'Sri Kalahasti side on enquiry'],
    cardPlaces: ['Tirumala', 'Tirupati'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: 'Package', price: 10999 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: 'Package', price: 13999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: 'Package', price: 16999 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: 'Package', price: 19999 }] },
    ],
    note: 'Share your darshan date and pickup point on WhatsApp. Darshan tickets are arranged by you unless confirmed otherwise.',
  },
  {
    slug: 'dharmasthala-kukke',
    name: 'Dharmasthala and Kukke Subramanya road trip',
    heading: 'Dharmasthala and Kukke Subramanya road trip',
    start: 'Bangalore',
    summary: 'Dharmasthala road trip by cab, priced by vehicle. Route and days are confirmed on WhatsApp.',
    charges: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    duration: 'Road trip, days confirmed on WhatsApp',
    tripLength: 'Multi-day',
    photo: clientGalleries['dharmasthala-kukke'][0],
    fromPrice: 12499,
    priceNote: 'Confirm toll, parking and driver bata when you book on WhatsApp.',
    places: ['Dharmasthala', 'Kukke Subramanya', 'Southadka Ganapathi side'],
    cardPlaces: ['Dharmasthala', 'Kukke Subramanya', 'Southadka'],
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: 'Package', price: 12499 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: 'Package', price: 15999 }] },
      { vehicle: 'Innova Crysta', options: [{ label: 'Package', price: 18499 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: 'Package', price: 21999 }] },
    ],
    note: 'Tell us your travel date, pickup point and group size. The final route is confirmed on WhatsApp.',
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
  },  {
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
];


export interface Destination {
  name: string;
  photo: Photo;
  line: string;
}

export const destinations: Destination[] = [
  { name: 'Pondicherry', photo: photos.pondicherry, line: 'Promenade Beach and the French quarter streets.' },
  { name: 'Rameshwaram', photo: photos.rameshwaram, line: 'Ramanathaswamy Temple and the Pamban bridge side.' },
  { name: 'Kedarnath', photo: photos.kedarnath, line: 'Ask us how the Kedarnath trip is arranged.' },
  { name: 'Badami and Pattadakal', photo: photos.badami, line: 'Cave temples and the Pattadakal temple group, one road trip.' },
  { name: 'Tumakuru', photo: photos.tumakuru, line: 'Devarayanadurga and the Tumakuru side temples.' },
  { name: 'Karwar', photo: photos.karwar, line: 'Beaches on the north Karnataka coast.' },
  { name: 'Gokarna and Murudeshwara', photo: photos.gokarna, line: 'Round trip covering Gokarna beaches and Murudeshwara temple.' },
  { name: 'Arunachala', photo: photos.arunachala, line: 'Arunachalesvara Temple at Tiruvannamalai.' },
];

export const enquireOnlyDomestic = ['Andaman', 'Manali'];

export const enquireOnlyInternational = [
  'Vietnam',
  'Dubai',
  'China',
  'Singapore',
  'Thailand',
  'Bhutan',
  'Sri Lanka',
  'Uzbekistan',
  'Malaysia',
  'Philippines',
  'Kazakhstan',
  'Hong Kong',
  'Switzerland',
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
    use: 'Longer drives and hill roads: Coorg, Chikmagalur, Goa and multi-day hire.',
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
    a: 'For Coorg, Chikmagalur, Goa, Ooty and the 2 to 10 day vehicle hire, toll and parking are separate from the fare. For the one-day Mysore and Nandi Hills trips and the newer poster packages (Wayanad, Shimoga, Udupi, Tirupati, Dharmasthala, Chitradurga, Hampi, Murudeshwara-Yana-Jog Falls-Mirjan Fort), confirm which charges are included when you book on WhatsApp. The waterfalls day trip is priced on enquiry.',
  },
  {
    q: 'What is driver bata, and is it extra?',
    a: 'Driver bata is the driver allowance for food and stay on multi-day trips. On the 2 to 10 day vehicle hire it is charged separate from the vehicle price. Ask for the bata amount for your trip when you enquire, so the full cost is clear before you start.',
  },
  {
    q: 'Where do package trips start?',
    a: 'Most package trips run Bangalore to Bangalore, including one-day Mysore, Nandi Hills, Coorg, Ooty, Wayanad and Shimoga. Local packages are available in Bangalore and Mysore. The standard Coorg fares are for the Bangalore return trip; a Mysore pickup may be possible, so ask for its fare rather than assuming the same price. The waterfalls day trip starts on the Mysore side. Mention your starting city in your message.',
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

