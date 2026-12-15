import { useState, type ReactNode } from 'react';
import { BUSINESS, PHONE_DISPLAY, PHONE_TEL, inr, wa, type Photo } from './data';

export function CallButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={PHONE_TEL}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-black ${className}`}
    >
      <PhoneIcon />
      Call {PHONE_DISPLAY}
    </a>
  );
}

export function WaButton({
  message,
  label = 'WhatsApp enquiry',
  className = '',
}: {
  message: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={wa(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-wa px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <WaIcon />
      {label}
    </a>
  );
}

export function CtaPair({ message, className = '' }: { message: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <WaButton message={message} />
      <CallButton />
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

const NAV = [
  { href: '/airport-cabs', label: 'Airport cabs' },
  { href: '/local-packages', label: 'Local packages' },
  { href: '/packages', label: 'Packages' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/fleet', label: 'Vehicles & hire' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <a href="/" className="flex items-center" aria-label={`${BUSINESS} home`}>
          <img src="/logo.svg" alt="Mysuru Holidays logo" className="h-11 w-auto sm:h-14" width={992} height={431} />
        </a>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold hover:text-brand-dark ${
                path === item.href || path.startsWith(item.href + '/') ? 'text-brand-dark' : 'text-ink'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-2 text-sm font-bold text-white"
            aria-label={`Call ${PHONE_DISPLAY}`}
          >
            <PhoneIcon />
            Call
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md border border-line bg-white p-2 text-ink"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block border-b border-line/60 py-3 font-display text-lg font-semibold text-ink last:border-0"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <CallButton />
            <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp" />
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-md bg-white p-2">
            <img src="/logo.svg" alt="Mysuru Holidays logo" className="h-12 w-auto" width={992} height={431} loading="lazy" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            Cab facilities from Bangalore and Mysore. Airport pickup and drop, local packages, and
            Bangalore-to-Bangalore tour packages for group, honeymoon, solo and family trips.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Trips</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><a className="hover:text-brand" href="/airport-cabs">Bangalore airport pickup and drop</a></li>
            <li><a className="hover:text-brand" href="/local-packages">Bangalore and Mysore local packages</a></li>
            <li><a className="hover:text-brand" href="/packages/one-day-mysore">One-day Mysore trip</a></li>
            <li><a className="hover:text-brand" href="/packages/coorg">Coorg 2 and 3 day trips</a></li>
            <li><a className="hover:text-brand" href="/packages/chikmagalur">Chikmagalur trip</a></li>
            <li><a className="hover:text-brand" href="/packages/goa">Goa 3 and 5 day trips</a></li>
            <li><a className="hover:text-brand" href="/destinations">More destinations</a></li>
            <li><a className="hover:text-brand" href="/fleet">Vehicles and 2–10 day hire</a></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold">Book on call or WhatsApp</h2>
          <p className="mt-3 text-sm text-white/80">
            <a href={PHONE_TEL} className="font-bold text-white hover:text-brand">{PHONE_DISPLAY}</a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp us" />
          </div>
          <ul className="mt-6 space-y-2 text-sm text-white/80">
            <li><a className="hover:text-brand" href="/faq">Questions and answers</a></li>
            <li><a className="hover:text-brand" href="/about">About us</a></li>
            <li><a className="hover:text-brand" href="/contact">Contact and enquiry form</a></li>
            <li><a className="hover:text-brand" href="/photo-credits">Photo credits</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 sm:px-6">
          <span>© {new Date().getFullYear()} {BUSINESS}</span>
          <span>Toll and parking separate where stated. Driver bata separate on multi-day hire.</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-white lg:hidden">
      <a href={PHONE_TEL} className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-ink">
        <PhoneIcon /> Call now
      </a>
      <a
        href={wa(`Hello ${BUSINESS}, I want to enquire about a cab.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-wa py-3.5 text-sm font-bold text-white"
      >
        <WaIcon /> WhatsApp
      </a>
    </div>
  );
}

export function Breadcrumbs({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 pt-5 text-sm text-palace sm:px-6">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a href="/" className="font-semibold text-brand-dark hover:underline">Home</a>
        </li>
        {trail.map((t, i) => (
          <li key={t.href} className="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {i === trail.length - 1 ? (
              <span aria-current="page" className="text-ink">{t.label}</span>
            ) : (
              <a href={t.href} className="font-semibold text-brand-dark hover:underline">{t.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  kicker,
  title,
  intro,
  photo,
}: {
  kicker: string;
  title: string;
  intro: string;
  photo?: Photo;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark">{kicker}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{intro}</p>
      {photo && (
        <figure className="mt-8">
          <img src={photo.src} alt={photo.alt} className="aspect-[16/8] w-full rounded-lg object-cover" loading="eager" />
          <figcaption className="mt-2 text-xs text-palace">{photo.caption}. Photo: Wikimedia Commons, see photo credits.</figcaption>
        </figure>
      )}
    </section>
  );
}

export function Section({
  id,
  kicker,
  title,
  children,
  className = '',
}: {
  id?: string;
  kicker?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-10 sm:px-6 ${className}`}>
      {kicker && <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark">{kicker}</p>}
      <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function PriceTable({
  head,
  rows,
  highlightFirstCol = true,
}: {
  head: string[];
  rows: (string | number)[][];
  highlightFirstCol?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white">
      <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
        <thead>
          <tr className="border-b-2 border-ink bg-paper">
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-display text-base font-semibold sm:px-5">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? 'bg-paper/60' : 'bg-white'}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-t border-line px-4 py-3 sm:px-5 ${
                    j === 0 && highlightFirstCol ? 'font-semibold' : ''
                  } ${typeof cell === 'number' ? 'font-bold text-brand-dark' : ''}`}
                >
                  {typeof cell === 'number' ? inr(cell) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 border-l-4 border-brand bg-white px-4 py-3 text-sm leading-relaxed text-ink/85">{children}</p>
  );
}

export function EnquiryBand({ message, title }: { message: string; title: string }) {
  return (
    <section className="border-y border-line bg-paper-deep">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-10 sm:px-6">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-ink/75">
            Send the trip, date and pickup point. Price and vehicle are confirmed in the same conversation.
          </p>
        </div>
        <CtaPair message={message} />
      </div>
    </section>
  );
}
