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

export interface Photo {
  src: string;
  /** Intrinsic width of the Wikimedia thumbnail in src (height varies by file). */
  width: number;
  alt: string;
  caption: string;
  filePage: string;
}

const W = 'https://upload.wikimedia.org/wikipedia/commons/thumb';
const C = 'https://commons.wikimedia.org/wiki/File:';

export const photos = {
  mysorePalace: {
    src: `${W}/8/8d/Mysore_Palace_S-KA-748.jpg/1280px-Mysore_Palace_S-KA-748.jpg`,
    width: 1280,
    alt: 'Mysore Palace front facade with its red domes',
    caption: 'Mysore Palace',
    filePage: `${C}Mysore_Palace_S-KA-748.jpg`,
  },
  airport: {
    src: `${W}/9/9e/Kempegowda_International_Airport%2C_Bengaluru_%28Ank_Kumar%2C_Infosys%29_01.jpg/1280px-Kempegowda_International_Airport%2C_Bengaluru_%28Ank_Kumar%2C_Infosys%29_01.jpg`,
    width: 1280,
    alt: 'Kempegowda International Airport terminal, Bengaluru',
    caption: 'Kempegowda International Airport, Bengaluru',
    filePage: `${C}Kempegowda_International_Airport,_Bengaluru_(Ank_Kumar,_Infosys)_01.jpg`,
  },
  vidhanaSoudha: {
    src: `${W}/e/e4/Vidhana_Soudha%2C_front_%2801%29.jpg/960px-Vidhana_Soudha%2C_front_%2801%29.jpg`,
    width: 960,
    alt: 'Vidhana Soudha building in Bangalore',
    caption: 'Vidhana Soudha, Bangalore',
    filePage: `${C}Vidhana_Soudha,_front_(01).jpg`,
  },
  bangalore: {
    src: `${W}/a/a5/Bangalore_Panorama.jpg/960px-Bangalore_Panorama.jpg`,
    width: 960,
    alt: 'Panoramic view of Bangalore city',
    caption: 'Bangalore',
    filePage: `${C}Bangalore_Panorama.jpg`,
  },
  chamundi: {
    src: `${W}/d/d1/Chamundeshwari_Temple_Mysore.jpg/960px-Chamundeshwari_Temple_Mysore.jpg`,
    width: 960,
    alt: 'Chamundeshwari Temple gopuram on Chamundi Hills, Mysore',
    caption: 'Chamundeshwari Temple, Chamundi Hills',
    filePage: `${C}Chamundeshwari_Temple_Mysore.jpg`,
  },
  abbeyFalls: {
    src: `${W}/5/51/Abbey_falls_2010.jpg/1280px-Abbey_falls_2010.jpg`,
    width: 1280,
    alt: 'Abbey Falls near Madikeri, Coorg',
    caption: 'Abbey Falls, Coorg',
    filePage: `${C}Abbey_falls_2010.jpg`,
  },
  mullayanagiri: {
    src: `${W}/a/a3/Mullayanagiri_Peak1.jpg/960px-Mullayanagiri_Peak1.jpg`,
    width: 960,
    alt: 'Mullayanagiri peak near Chikmagalur',
    caption: 'Mullayanagiri, Chikmagalur',
    filePage: `${C}Mullayanagiri_Peak1.jpg`,
  },
  goa: {
    src: `${W}/9/9c/Palolem_Beach%2C_South_Goa.jpg/1280px-Palolem_Beach%2C_South_Goa.jpg`,
    width: 1280,
    alt: 'Palolem Beach in South Goa',
    caption: 'Palolem Beach, Goa',
    filePage: `${C}Palolem_Beach,_South_Goa.jpg`,
  },
  nandiHills: {
    src: `${W}/5/59/Panoramic_view_from_Nandi_Hills.jpg/960px-Panoramic_view_from_Nandi_Hills.jpg`,
    width: 960,
    alt: 'View over the plains from Nandi Hills',
    caption: 'Nandi Hills',
    filePage: `${C}Panoramic_view_from_Nandi_Hills.jpg`,
  },
  gaganachukki: {
    src: `${W}/4/46/Gaganachukki_waterfalls%2C_Karnataka%2C_India_%282006%29_3.jpg/960px-Gaganachukki_waterfalls%2C_Karnataka%2C_India_%282006%29_3.jpg`,
    width: 960,
    alt: 'Gaganachukki Falls on the Kaveri at Shivanasamudra',
    caption: 'Gaganachukki Falls, Shivanasamudra',
    filePage: `${C}Gaganachukki_waterfalls,_Karnataka,_India_(2006)_3.jpg`,
  },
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
  duration: string;
  photo: Photo;
  fromPrice?: number;
  priceNote: string;
  places?: string[];
  priceRows?: { vehicle: string; options: { label: string; price: number }[] }[];
  note: string;
}

export const packages: PackageInfo[] = [
  {
    slug: 'one-day-mysore',
    name: 'One-day Mysore trip from Bangalore',
    duration: '1 day, Bangalore to Bangalore',
    photo: photos.mysorePalace,
    fromPrice: 6000,
    priceNote: 'Quoted as all include. Confirm on WhatsApp what the price covers for your date.',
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
      { vehicle: 'Sedan', options: [{ label: '1 day', price: 6000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '1 day', price: 9500 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '1 day', price: 12000 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '1 day', price: 15000 }] },
    ],
    note: 'Leave Bangalore in the morning, cover Srirangapatna on the way in, and finish at KRS Dam before the drive back. Tell us your pickup point and how many of you are travelling.',
  },
  {
    slug: 'coorg',
    name: 'Coorg trip from Bangalore',
    duration: '2 or 3 days, Bangalore to Bangalore',
    photo: photos.abbeyFalls,
    fromPrice: 8000,
    priceNote: 'Toll and parking separate.',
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
      { vehicle: 'Sedan', options: [{ label: '2 days', price: 8000 }, { label: '3 days', price: 12000 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '2 days', price: 10600 }, { label: '3 days', price: 15900 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '2 days', price: 11800 }, { label: '3 days', price: 17700 }] },
      { vehicle: 'Tempo Traveller', options: [{ label: '2 days', price: 14400 }, { label: '3 days', price: 22000 }] },
    ],
    note: 'You can start this trip from Bangalore or Mysore. Stay is arranged by you; the vehicle prices listed for this package are for the vehicle and driver.',
  },
  {
    slug: 'chikmagalur',
    name: 'Chikmagalur trip from Bangalore',
    duration: '3-day itinerary, Bangalore to Bangalore',
    photo: photos.mullayanagiri,
    fromPrice: 8000,
    priceNote: 'Vehicle prices are the same as Coorg. Toll and parking separate.',
    places: [
      'Day 1: Shravanabelagola, Belavadi Veera Narayana Temple, reach Chikmagalur homestay',
      'Day 2: Mullayanagiri Peak, Seethalayyanagiri, Baba Budangiri, Manikyadhara Falls, Jhari Falls by local jeep, coffee plantation, Hirekolale Lake',
      'Day 3, option A: Bhadra Tiger Reserve safari from Muthodi Gate at 6:30 AM, Kemmanagundi Z Point, Kallathigiri Falls, Amriteshwara Temple at Amruthapura, return to Bengaluru',
      'Day 3, option B: Kemmanagundi Z Point, Hebbe Falls by local jeep, Kallathigiri Falls, Amriteshwara Temple at Amruthapura, return to Bengaluru',
    ],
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
    name: 'Goa trip from Bangalore',
    duration: '3 or 5 days, Bangalore to Bangalore',
    photo: photos.goa,
    fromPrice: 19500,
    priceNote: 'Toll and parking separate.',
    priceRows: [
      { vehicle: 'Sedan', options: [{ label: '3 days', price: 19500 }, { label: '5 days', price: 27500 }] },
      { vehicle: 'Maruti Ertiga', options: [{ label: '3 days', price: 25500 }, { label: '5 days', price: 33600 }] },
      { vehicle: 'Innova Crysta', options: [{ label: '3 days', price: 28500 }, { label: '5 days', price: 40000 }] },
    ],
    note: 'Tell us which part of Goa you are staying in and the places you want covered, and the route for each day is fixed on WhatsApp before you travel.',
  },
  {
    slug: 'nandi-hills-isha',
    name: 'One-day Nandi Hills and Isha Foundation trip',
    duration: '1 day round trip from Bangalore',
    photo: photos.nandiHills,
    priceNote: 'Price on enquiry. Message your date and group size on WhatsApp.',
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
    name: 'Mysore one-day trip: Gaganachukki, Barachukki and Talakadu',
    duration: '1 day, Mysore side',
    photo: photos.gaganachukki,
    priceNote: 'Price on enquiry. Message your date and group size on WhatsApp.',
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
];

export interface Destination {
  name: string;
  photo: Photo;
  line: string;
}

export const destinations: Destination[] = [
  { name: 'Pondicherry', photo: photos.pondicherry, line: 'Promenade Beach and the French quarter streets.' },
  { name: 'Tirupati', photo: photos.tirupati, line: 'Tirumala darshan trip by cab.' },
  { name: 'Rameshwaram', photo: photos.rameshwaram, line: 'Ramanathaswamy Temple and the Pamban bridge side.' },
  { name: 'Kedarnath', photo: photos.kedarnath, line: 'Ask us how the Kedarnath trip is arranged.' },
  { name: 'Badami and Pattadakal', photo: photos.badami, line: 'Cave temples and the Pattadakal temple group, one road trip.' },
  { name: 'Chitradurga', photo: photos.chitradurga, line: 'The fort and its seven walls of stone.' },
  { name: 'Tumakuru', photo: photos.tumakuru, line: 'Devarayanadurga and the Tumakuru side temples.' },
  { name: 'Karwar', photo: photos.karwar, line: 'Beaches on the north Karnataka coast.' },
  { name: 'Gokarna and Murudeshwara', photo: photos.gokarna, line: 'Round trip covering Gokarna beaches and Murudeshwara temple.' },
  { name: 'Lepakshi', photo: photos.lepakshi, line: 'Veerabhadra temple, the hanging pillar and the big Nandi.' },
  { name: 'Arunachala', photo: photos.arunachala, line: 'Arunachalesvara Temple at Tiruvannamalai.' },
  { name: 'Ooty', photo: photos.ooty, line: 'Ooty Lake, gardens and the Nilgiri hills.' },
  { name: 'Shimoga', photo: photos.jogFalls, line: 'Jog Falls and the Shimoga side.' },
  { name: 'Dharmasthala and Kukke Subramanya', photo: photos.dharmasthala, line: 'Both temple towns in one trip.' },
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
    a: 'For Coorg, Chikmagalur, Goa and the 2 to 10 day vehicle hire, toll and parking are separate and paid over the vehicle price. The one-day Mysore trip is quoted as all include; confirm on WhatsApp what it covers for your date before you book.',
  },
  {
    q: 'What is driver bata, and is it extra?',
    a: 'Driver bata is the driver allowance for food and stay on multi-day trips. On the 2 to 10 day vehicle hire it is charged separate from the vehicle price. Ask for the bata amount for your trip when you enquire, so the full cost is clear before you start.',
  },
  {
    q: 'Do packages start and end in Bangalore?',
    a: 'Yes. Package trips run Bangalore to Bangalore. You can also start from Mysore, so say so in your message if that is your starting point.',
  },
  {
    q: 'How do I book?',
    a: 'Call or message on WhatsApp with the trip, your date, pickup point and how many people are travelling. The vehicle and price are confirmed in that conversation. There is no online payment step on this website.',
  },
  {
    q: 'What does the Bangalore airport cab cost?',
    a: 'Airport pickup and drop is ₹1,500 by Sedan, ₹2,500 by Maruti Ertiga and ₹3,000 by Innova Crysta. Share your flight time and pickup or drop point on WhatsApp and the cab is arranged for that time.',
  },
  {
    q: 'Which vehicle should a family or group take?',
    a: 'A Sedan suits a couple or small family. The Ertiga gives a family an extra row of seats. The Innova Crysta is the comfortable pick for hill roads and long days. Groups travelling together take the Tempo Traveller. Tell us your group size and we will say which vehicle fits.',
  },
];
