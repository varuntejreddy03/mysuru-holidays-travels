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
  PhotoCreditsPage,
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
    title: base('Bangalore Airport Cabs, Mysore Trips and Tour Packages'),
    description: `Airport pickup and drop in Bangalore from ₹1,500, Bangalore and Mysore local packages, one-day Mysore trip, Coorg, Chikmagalur and Goa packages. Call or WhatsApp ${PHONE_DISPLAY}.`,
  },
  {
    path: '/airport-cabs',
    title: base('Bangalore Airport Pickup and Drop from ₹1,500'),
    description: `Bangalore airport to city and city to airport cab: Sedan ₹1,500, Maruti Ertiga ₹2,500, Innova Crysta ₹3,000. Book on call or WhatsApp ${PHONE_DISPLAY}.`,
    breadcrumb: [{ href: '/airport-cabs', label: 'Airport cabs' }],
  },
  {
    path: '/local-packages',
    title: base('Bangalore and Mysore Local Cab Packages'),
    description:
      'Local cab package 4 hrs/40 km from ₹1,300, 6 hrs/60 km and 8 hrs/80 km slabs for Sedan, Maruti Ertiga and Innova Crysta in Bangalore and Mysore.',
    breadcrumb: [{ href: '/local-packages', label: 'Local packages' }],
  },
  {
    path: '/packages',
    title: base('Tour Packages from Bangalore'),
    description:
      'One-day Mysore, Coorg, Chikmagalur, Goa, Nandi Hills and Isha Foundation, and Mysore waterfalls packages from Bangalore, priced by vehicle.',
    breadcrumb: [{ href: '/packages', label: 'Packages' }],
  },
  ...packages.map((pkg) => ({
    path: `/packages/${pkg.slug}`,
    title: base(pkg.name),
    description: `${pkg.name}. ${pkg.duration}. ${
      pkg.fromPrice ? `Vehicle prices from ₹${pkg.fromPrice.toLocaleString('en-IN')}.` : 'Price on enquiry.'
    } ${pkg.priceNote} Book on WhatsApp ${PHONE_DISPLAY}.`,
    breadcrumb: [
      { href: '/packages', label: 'Packages' },
      { href: `/packages/${pkg.slug}`, label: pkg.name },
    ],
  })),
  {
    path: '/destinations',
    title: base('Destinations: Pondicherry, Tirupati, Badami, Gokarna, Ooty'),
    description:
      'Cab trips to Pondicherry, Tirupati, Rameshwaram, Kedarnath, Badami and Pattadakal, Chitradurga, Karwar, Gokarna and Murudeshwara, Lepakshi, Arunachala, Ooty, Shimoga, Dharmasthala and Kukke Subramanya. Priced on enquiry.',
    breadcrumb: [{ href: '/destinations', label: 'Destinations' }],
  },
  {
    path: '/fleet',
    title: base('Vehicles and 2 to 10 Day Hire Prices'),
    description:
      'Sedan, Maruti Ertiga, Innova Crysta and Tempo Traveller hire for 2 to 10 days, from ₹7,200. Driver bata, toll and parking separate.',
    breadcrumb: [{ href: '/fleet', label: 'Vehicles and hire' }],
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
    path: '/faq',
    title: base('FAQ: Toll, Parking, Driver Bata, Booking'),
    description:
      'Are toll and parking included? What is driver bata? Do packages run Bangalore to Bangalore? How booking on WhatsApp works, and airport cab prices.',
    breadcrumb: [{ href: '/faq', label: 'FAQ' }],
  },
  {
    path: '/photo-credits',
    title: base('Photo Credits'),
    description: 'Freely licensed Wikimedia Commons destination photos used on this site, with links to each file page.',
    breadcrumb: [{ href: '/photo-credits', label: 'Photo credits' }],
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
    case '/destinations':
      return <DestinationsPage />;
    case '/fleet':
      return <FleetPage />;
    case '/about':
      return <AboutPage />;
    case '/contact':
      return <ContactPage />;
    case '/faq':
      return <FaqPage />;
    case '/photo-credits':
      return <PhotoCreditsPage />;
    default: {
      const pkg = packages.find((p) => `/packages/${p.slug}` === path);
      return pkg ? <PackagePage pkg={pkg} /> : <NotFoundPage />;
    }
  }
}

export default function App({ path }: { path: string }) {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return (
    <div className="flex min-h-screen flex-col pb-14 lg:pb-0">
      <Header path={clean} />
      <main className="flex-1">{pageFor(clean)}</main>
      <Footer />
      <MobileBar />
    </div>
  );
}
