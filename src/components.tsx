import { useEffect, useState, type ReactNode } from 'react';
import { BUSINESS, PHONE_DISPLAY, PHONE_TEL, inr, wa, type Photo } from './data';

/* Shared chrome + primitives. Visual system lives in index.css (.mh-*).
   Exported names/props are stable; new props are optional only. */

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mh-container ${className}`}>{children}</div>;
}

export function CallButton({
  className = '',
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a href={PHONE_TEL} className={`mh-btn mh-btn-call ${className}`}>
      <PhoneIcon />
      {label ?? `Call ${PHONE_DISPLAY}`}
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
      className={`mh-btn mh-btn-wa ${className}`}
    >
      <WaIcon />
      {label}
    </a>
  );
}

export function CtaPair({ message, className = '' }: { message: string; className?: string }) {
  return (
    <div
      className={`flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap [&>a]:w-full min-[480px]:[&>a]:w-auto ${className}`}
    >
      <WaButton message={message} />
      <CallButton />
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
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

function isActive(path: string, href: string) {
  return path === href || path.startsWith(href + '/');
}

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mh-container flex min-h-14 items-center justify-between gap-3 py-2 sm:min-h-16">
        <a
          href="/"
          className="flex shrink-0 items-center rounded-md"
          aria-label={`${BUSINESS} home`}
          aria-current={path === '/' ? 'page' : undefined}
        >
          <img src="/logo.svg" alt="" className="h-11 w-auto sm:h-12" width={992} height={431} />
        </a>
        <nav className="hidden items-center gap-3 xl:gap-5 lg:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = isActive(path, item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center whitespace-nowrap border-b-2 text-[15px] font-semibold transition-colors hover:text-brand-dark ${
                  active ? 'border-brand text-brand-dark' : 'border-transparent text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={PHONE_TEL}
            className="mh-btn mh-btn-brand min-h-11 shrink-0 whitespace-nowrap px-4 tabular-nums"
          >
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={PHONE_TEL}
            className="mh-btn mh-btn-brand min-h-11 px-3.5"
            aria-label={`Call ${PHONE_DISPLAY}`}
          >
            <PhoneIcon />
            Call
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong bg-white text-ink"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <div className="mh-container pb-5 pt-1">
            {NAV.map((item) => {
              const active = isActive(path, item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-12 items-center justify-between border-b border-line/70 text-base font-semibold last:border-0 ${
                    active ? 'text-brand-dark' : 'text-ink'
                  }`}
                >
                  {item.label}
                  {active && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />}
                </a>
              );
            })}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <CallButton label="Call now" />
              <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

const FOOTER_TRIPS = [
  { href: '/airport-cabs', label: 'Bangalore airport pickup and drop' },
  { href: '/local-packages', label: 'Bangalore and Mysore local packages' },
  { href: '/packages/one-day-mysore', label: 'One-day Mysore trip' },
  { href: '/packages/coorg', label: 'Coorg 2 and 3 day trips' },
  { href: '/packages/chikmagalur', label: 'Chikmagalur trip' },
  { href: '/packages/goa', label: 'Goa 3 and 5 day trips' },
  { href: '/destinations', label: 'More destinations' },
  { href: '/fleet', label: 'Vehicles and 2–10 day hire' },
];

const FOOTER_LINKS = [
  { href: '/faq', label: 'Questions and answers' },
  { href: '/about', label: 'About us' },
  { href: '/contact', label: 'Contact and enquiry form' },
  { href: '/photo-credits', label: 'Photo credits' },
];

export function Footer() {
  return (
    <footer className="mh-footer bg-ink text-white">
      <div className="mh-container grid gap-10 py-12 sm:py-14 md:grid-cols-3 md:gap-8">
        <div>
          <div className="inline-block rounded-lg bg-white p-2.5">
            <img src="/logo.svg" alt="Mysuru Holidays logo" className="h-11 w-auto sm:h-12" width={992} height={431} loading="lazy" />
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/75">
            Cabs from Bangalore and Mysore. Airport pickup and drop, local packages, and
            Bangalore-to-Bangalore tour packages for group, honeymoon, solo and family trips.
          </p>
        </div>
        <nav aria-label="Trips">
          <h2 className="mh-card-title">Trips</h2>
          <ul className="mt-2 text-[15px] text-white/80">
            {FOOTER_TRIPS.map((item) => (
              <li key={item.href}>
                <a className="inline-flex min-h-11 items-center py-1 hover:text-brand" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mh-card-title">Book on call or WhatsApp</h2>
          <p className="mt-3">
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-11 items-center font-display text-2xl font-semibold tabular-nums text-white hover:text-brand"
            >
              {PHONE_DISPLAY}
            </a>
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp us" />
          </div>
          <ul className="mt-5 text-[15px] text-white/80">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <a className="inline-flex min-h-11 items-center py-1 hover:text-brand" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mh-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-[13px] leading-relaxed text-white/70">
          <span>© {new Date().getFullYear()} {BUSINESS}</span>
          <span>Toll and parking separate where stated. Driver bata separate on multi-day hire.</span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar({
  message = `Hello ${BUSINESS}, I want to enquire about a cab.`,
}: {
  message?: string;
} = {}) {
  return (
    <nav
      aria-label="Call or WhatsApp"
      className="mh-mobile-bar fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line bg-white lg:hidden"
    >
      <a
        href={PHONE_TEL}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className="flex min-h-14 items-center justify-center gap-2 border-r border-line px-3 text-[15px] font-bold text-ink active:bg-paper"
      >
        <PhoneIcon /> Call now
      </a>
      <a
        href={wa(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 bg-wa px-3 text-[15px] font-bold text-white active:bg-wa-dark"
      >
        <WaIcon /> WhatsApp
      </a>
    </nav>
  );
}

export function Breadcrumbs({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mh-container pt-2 text-sm text-palace">
      <ol className="flex flex-wrap items-center gap-x-1.5">
        <li>
          <a
            href="/"
            className="-ml-1 inline-flex min-h-11 items-center px-1 font-semibold text-brand-dark hover:underline hover:underline-offset-4"
          >
            Home
          </a>
        </li>
        {trail.map((t, i) => (
          <li key={t.href} className={`flex items-center gap-x-1.5 ${i === trail.length - 1 ? 'max-sm:hidden' : ''}`}>
            <span aria-hidden="true" className="text-palace/70">/</span>
            {i === trail.length - 1 ? (
              <span aria-current="page" className="inline-flex min-h-11 items-center font-medium text-ink">
                {t.label}
              </span>
            ) : (
              <a
                href={t.href}
                className="inline-flex min-h-11 items-center px-1 font-semibold text-brand-dark hover:underline hover:underline-offset-4"
              >
                {t.label}
              </a>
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
  children,
  className = '',
}: {
  kicker: string;
  title: string;
  intro: string;
  photo?: Photo;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mh-container pb-[calc(var(--space-section)/2)] pt-5 sm:pt-8 ${className}`}>
      <p className="mh-kicker">{kicker}</p>
      <h1 className="mh-h1 mt-2.5 max-w-3xl">{title}</h1>
      <p className="mh-lead mt-4 max-w-2xl">{intro}</p>
      {children}
      {photo && (
        <figure className="mt-8">
          <img
            src={photo.src}
            alt={photo.alt}
            className="aspect-[4/3] w-full rounded-lg object-cover sm:aspect-[16/8]"
            loading="eager"
          />
          <figcaption className="mt-2 text-[13px] leading-relaxed text-palace">
            {photo.caption}. Photo: Wikimedia Commons, see photo credits.
          </figcaption>
        </figure>
      )}
    </section>
  );
}

export function Section({
  id,
  kicker,
  title,
  intro,
  children,
  className = '',
}: {
  id?: string;
  kicker?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mh-container mh-section scroll-mt-20 ${className}`}>
      {kicker && <p className="mh-kicker">{kicker}</p>}
      <h2 className={`mh-h2 max-w-3xl ${kicker ? 'mt-2.5' : ''}`}>{title}</h2>
      {intro && <p className="mh-lead mt-3 max-w-2xl">{intro}</p>}
      <div className="mt-6 sm:mt-7">{children}</div>
    </section>
  );
}

export function PriceTable({
  head,
  rows,
  highlightFirstCol = true,
  caption,
  className = '',
}: {
  head: string[];
  rows: (string | number)[][];
  highlightFirstCol?: boolean;
  caption?: string;
  className?: string;
}) {
  // Columns that hold prices are right-aligned; the first column is the row
  // header. Wide tables (4+ columns) use fixed layout so they fit a phone
  // screen with wrapped headings instead of scrolling sideways.
  const numericCol = head.map((_, j) => rows.some((row) => typeof row[j] === 'number'));
  const wide = head.length >= 4;
  return (
    <div className={`overflow-hidden rounded-lg border border-line bg-white shadow-card ${className}`}>
      <table className={`w-full text-left text-sm sm:text-base ${wide ? 'table-fixed' : ''}`}>
        <caption className="sr-only">{caption ?? `Prices by ${head.join(', ')}`}</caption>
        <thead>
          <tr className="border-b-2 border-ink bg-paper">
            {head.map((h, j) => (
              <th
                key={h}
                scope="col"
                className={`px-3 py-3 align-bottom font-display text-[15px] font-semibold leading-snug sm:px-5 sm:text-base ${
                  wide && j === 0 ? 'w-[27%]' : ''
                } ${numericCol[j] ? 'text-right' : ''}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 ? 'bg-paper/60' : 'bg-white'}>
              {row.map((cell, j) => {
                const cellClass = `border-t border-line px-3 py-3 align-top leading-snug [overflow-wrap:anywhere] sm:px-5 ${
                  numericCol[j] ? 'text-right' : ''
                }`;
                if (j === 0 && highlightFirstCol) {
                  return (
                    <th key={j} scope="row" className={`${cellClass} font-semibold`}>
                      {typeof cell === 'number' ? inr(cell) : cell}
                    </th>
                  );
                }
                return (
                  <td
                    key={j}
                    className={`${cellClass} ${typeof cell === 'number' ? 'mh-price' : 'text-ink/85'}`}
                  >
                    {typeof cell === 'number' ? inr(cell) : cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mt-4 rounded-lg border border-line border-l-4 border-l-brand bg-white px-4 py-3.5 text-[15px] leading-relaxed text-ink/85 ${className}`}
    >
      {children}
    </p>
  );
}

export function EnquiryBand({
  message,
  title,
  intro = 'Send the trip, date and pickup point. Price and vehicle are confirmed in the same conversation.',
}: {
  message: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-y border-line bg-paper-deep">
      <div className="mh-container flex flex-col gap-5 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="mh-h2">{title}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-palace">{intro}</p>
        </div>
        <CtaPair message={message} className="shrink-0" />
      </div>
    </section>
  );
}
