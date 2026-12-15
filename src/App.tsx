import type { ReactNode } from 'react';
import { BUSINESS, PHONE_DISPLAY, SITE_URL, packages } from './data';
import { Footer, Header, MobileBar } from './components';
import {
  AboutPage,
  AirportPage,
  ContactPage,
  DestinationsPage,
  FaqPage,
  FleetPage,
  HomePage,
  LocalPage,
  NotFoundPage,
  PackagePage,
  PackagesPage,
  PaymentPage,
  ReelsPage,
} from './pages';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  breadcrumb?: { href: string; label: string }[];
}

const base = (s: string) => `${s} | ${BUSINESS}`;

export const routes: RouteMeta[] = [
  {
    path: '/',
    title: base('Bangalore Airport Cab, Mysore Trips and Tour Packages'),
    description: `Bangalore airport cab for pickup and drop from ₹1,500, Bangalore and Mysore local cab packages, and one-day Mysore, Coorg, Chikmagalur and Goa trips. Call or WhatsApp ${PHONE_DISPLAY}.`,
  },
  {
    path: '/airport-cabs',
    title: base('Bangalore Airport Cab: Pickup and Drop from ₹1,500'),
    description: `Bangalore airport to city and city to airport cab: Sedan ₹1,500, Maruti Ertiga ₹2,500, Innova Crysta ₹3,000. Book on call or WhatsApp ${PHONE_DISPLAY}.`,
    breadcrumb: [{ href: '/airport-cabs', label: 'Airport cabs' }],
  },
  {
    path: '/local-packages',
    title: base('Bangalore & Mysore Local Cab Packages'),
    description:
      'Bangalore local cab packages and Mysore local cab packages: 4 hrs/40 km from ₹1,300, plus 6 hrs/60 km and 8 hrs/80 km slabs for Sedan, Maruti Ertiga and Innova Crysta.',
    breadcrumb: [{ href: '/local-packages', label: 'Local packages' }],
  },
  {
    path: '/packages',
    title: base('Tour Packages from Bangalore'),
    description:
      'One-day Mysore trip from Bangalore, Coorg cab package from Bangalore, plus Chikmagalur, Goa, Nandi Hills and Isha Foundation, and Mysore waterfalls packages, priced by vehicle.',
    breadcrumb: [{ href: '/packages', label: 'Packages' }],
  },
  ...packages.map((pkg) => ({
    path: `/packages/${pkg.slug}`,
    title: base(pkg.name),
    description:
      pkg.slug === 'coorg'
        ? `Coorg cab packages from Bangalore for 2 or 3 days, Bangalore return vehicle prices from ₹8,000. Toll and parking separate. Ask for the fare for a Mysore pickup. Book on WhatsApp ${PHONE_DISPLAY}.`
        : `${pkg.name}. ${pkg.duration}. ${
      pkg.fromPrice
        ? `Vehicle prices from ₹${pkg.fromPrice.toLocaleString('en-IN')}. ${pkg.priceNote}`
        : 'Price on enquiry — send your date, pickup point and group size for a quote.'
      } Book on WhatsApp ${PHONE_DISPLAY}.`,
    breadcrumb: [
      { href: '/packages', label: 'Packages' },
      { href: `/packages/${pkg.slug}`, label: pkg.name },
    ],
  })),
  {
    path: '/destinations',
    title: base('Destinations: Pondicherry, Tirupati, Badami, Gokarna, Ooty'),
    description:
      'Cab trips from Bangalore and Mysore to Pondicherry, Tirupati, Rameshwaram, Badami, Gokarna and Murudeshwara, Ooty, Dharmasthala and more. Priced on enquiry.',
    breadcrumb: [{ href: '/destinations', label: 'Destinations' }],
  },
  {
    path: '/fleet',
    title: base('Innova Crysta Hire in Bangalore and Vehicle Hire Prices'),
    description:
      'Innova Crysta hire in Bangalore, plus Sedan, Maruti Ertiga and Tempo Traveller hire for 2 to 10 days from ₹7,200. Driver bata, toll and parking separate.',
    breadcrumb: [{ href: '/fleet', label: 'Vehicles and hire' }],
  },
  {
    path: '/reels',
    title: base('Trip Reels on Instagram'),
    description:
      'Watch Instagram reels from Mysuru Holidays Travels trips: Bangalore, Mysore, Coorg, Chikmagalur, Goa, Gokarna, Karwar, Badami and more. Book the same trip on WhatsApp.',
    breadcrumb: [{ href: '/reels', label: 'Trip reels' }],
  },
  {
    path: '/about',
    title: base('About: Cabs from Bangalore and Mysore'),
    description: `${BUSINESS} runs airport cabs, Bangalore and Mysore local packages and Bangalore-to-Bangalore tour packages for group, honeymoon, solo and family trips.`,
    breadcrumb: [{ href: '/about', label: 'About' }],
  },
  {
    path: '/contact',
    title: base('Contact: Call or WhatsApp to Book'),
    description: `Book a cab or package on call or WhatsApp at ${PHONE_DISPLAY}. The enquiry form writes your trip details into a WhatsApp message.`,
    breadcrumb: [{ href: '/contact', label: 'Contact' }],
  },
  {
    path: '/payment',
    title: base('Payment: Scan UPI QR and Send UTR on WhatsApp'),
    description:
      'Pay Mysuru Holidays Travels by scanning the PhonePe UPI QR code, then send your amount, name, trip and 12-character UTR number on WhatsApp.',
    breadcrumb: [{ href: '/payment', label: 'Payment' }],
  },
  {
    path: '/faq',
    title: base('FAQ: Toll, Parking, Driver Bata, Booking'),
    description:
      'Are toll and parking included? What is driver bata? Do packages run Bangalore to Bangalore? How booking on WhatsApp works, and airport cab prices.',
    breadcrumb: [{ href: '/faq', label: 'FAQ' }],
  },
];

export function canonicalFor(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

function pageFor(path: string): ReactNode {
  switch (path) {
    case '/':
      return <HomePage />;
    case '/airport-cabs':
      return <AirportPage />;
    case '/local-packages':
      return <LocalPage />;
    case '/packages':
      return <PackagesPage />;
    case '/reels':
      return <ReelsPage />;
    case '/destinations':
      return <DestinationsPage />;
    case '/fleet':
      return <FleetPage />;
    case '/about':
      return <AboutPage />;
    case '/contact':
      return <ContactPage />;
    case '/payment':
      return <PaymentPage />;
    case '/faq':
      return <FaqPage />;
    default: {
      const pkg = packages.find((p) => `/packages/${p.slug}` === path);
      return pkg ? <PackagePage pkg={pkg} /> : <NotFoundPage />;
    }
  }
}

export default function App({ path }: { path: string }) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-md focus:bg-white focus:px-4 focus:font-semibold focus:text-ink focus:underline"
      >
        Skip to main content
      </a>
      <Header path={clean} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {pageFor(clean)}
      </main>
      <Footer />
      <MobileBar path={clean} />
    </div>
  );
}
