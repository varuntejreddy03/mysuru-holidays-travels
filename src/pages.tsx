import { useEffect, useRef, useState, type FormEvent, type ReactNode, type ComponentProps } from 'react';
import {
  BUSINESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  VEHICLES,
  airportPrices,
  clientGalleries,
  destinations,
  enquireMessage,
  enquireOnlyDomestic,
  enquireOnlyInternational,
  faqs,
  fleet,
  hireTable,
  inr,
  localSlabs,
  packages,
  photos,
  wa,
  type PackageInfo,
  type Photo,
} from './data';
import {
  AnimatedHeading,
  ArrowIcon,
  Breadcrumbs,
  CallButton,
  FareBaseline,
  Note,
  RouteLine,
  Section,
  WaButton,
} from './components';

const enquire = enquireMessage;
const AIRPORT_MESSAGE = `Hello ${BUSINESS}, I would like to enquire about a Bangalore airport cab. My flight time, terminal and pickup or drop location are:`;

/* ---------------- Shared pieces ---------------- */

/**
 * Local premium photos carry responsive fields (srcSet/sizes/height) in
 * data.ts; remote entries may not. Every usage below picks them up when
 * present and still renders when absent.
 */
type PhotoExt = Photo & { objectPosition?: string };

const CARD_SIZES =
  '(min-width: 1024px) 360px, (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2rem)';
const FIGURE_HALF_SIZES = '(min-width: 1024px) 544px, calc(100vw - 2rem)';
const FIGURE_FULL_SIZES = '(min-width: 1208px) 1112px, calc(100vw - 2rem)';
const DESTINATION_SIZES =
  '(min-width: 1024px) 268px, (min-width: 640px) calc(50vw - 2rem), calc(100vw - 2rem)';
const REEL_SIZES = '(min-width: 768px) 268px, calc(50vw - 2rem)';

function photoImgProps(photo: Photo, sizes?: string) {
  const ext = photo as PhotoExt;
  return {
    src: ext.src,
    srcSet: ext.srcSet,
    sizes: sizes ?? ext.sizes,
    width: ext.width,
    height: ext.height,
    style: ext.objectPosition ? { objectPosition: ext.objectPosition } : undefined,
  };
}

// A photo may have failed before React hydrated the static markup.
function TravelImage(props: ComponentProps<'img'>) {
  const image = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = image.current;
    if (el?.complete && !el.naturalWidth) setFailed(true);
  }, []);
  if (!failed)
    return (
      <img decoding="async" {...props} ref={image} onError={() => setFailed(true)} />
    );

  return (
    <svg className={`mh-landscape ${props.className ?? ''}`} aria-hidden="true"
      viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">
      <rect width="480" height="300" fill="#f5e4c7" />
      <circle cx="319" cy="121" r="52" fill="#f47a31" />
      <path fill="#d69967" d="M0 135Q60 95 158 161T342 160T480 141V300H0Z" />
      <path fill="#966040" d="M0 185Q128 221 226 167T480 184V300H0Z" />
      <path fill="#486451" d="M0 173Q64 145 189 209T480 192V300H0Z" />
      <path fill="#203e34" d="M0 235Q95 262 256 215T480 228V300H0Z" />
      <path fill="#f5e4c7" d="M124 300Q151 256 249 240T238 201Q383 228 258 250T209 300Z" />
      <path className="mh-flight" fill="none" stroke="#8a3608" strokeWidth="1.5"
        strokeDasharray="5 5" d="M65 103Q139 31 172 81C210 140 90 89 220 59" />
      <path transform="translate(219 40) rotate(22 12 12)" fill="#8a3608" d={fareIcons.flight} />
    </svg>
  );
}

function PhotoFigure({
  photo,
  className = '',
  aspect = 'aspect-[16/9]',
  width = 1280,
  height = 720,
  eager = false,
  sizes = FIGURE_HALF_SIZES,
}: {
  photo: Photo;
  className?: string;
  aspect?: string;
  width?: number;
  height?: number;
  eager?: boolean;
  sizes?: string;
}) {
  const img = photoImgProps(photo, sizes);
  return (
    <figure className={className}>
      <div className="mh-hero-media rounded-[20px]">
        <TravelImage
          {...img}
          alt={photo.alt}
          width={img.width ?? width}
          height={img.height ?? height}
          className={`${aspect} h-auto w-full object-center ${photo.fit === 'contain' ? 'bg-[#faf6ef] object-contain' : 'object-cover'}`}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
        />
      </div>
      <figcaption className="mt-2 text-[13px] leading-5 text-body">
        {photo.caption.endsWith('.') ? photo.caption : `${photo.caption}.`}
      </figcaption>
    </figure>
  );
}

function PageIntro({
  title,
  intro,
  detail,
  children,
}: {
  title: string;
  intro: string;
  detail?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mh-container pb-6 pt-4 lg:pb-8">
      <AnimatedHeading as="h1" immediate text={title} className={`mh-h1 max-w-3xl ${title.length > 38 ? 'mh-h1-long' : ''}`} />
      <p className="mh-lead mt-3">{intro}</p>
      {detail && <p className="mh-support mt-2 max-w-[62ch]">{detail}</p>}
      {children}
    </section>
  );
}

/** One green WhatsApp action inline; Call lives in header / sticky bar. */
function WaRow({
  message,
  waLabel = 'Enquire on WhatsApp',
  ariaLabel,
  className = '',
  children,
}: {
  message: string;
  waLabel?: string;
  ariaLabel?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <WaButton message={message} label={waLabel} ariaLabel={ariaLabel} />
      {children}
    </div>
  );
}

function ArrowLink({
  href,
  children,
  ariaLabel,
  className = '',
}: {
  href: string;
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a href={href} aria-label={ariaLabel} className={`mh-arrow-link ${className}`}>
      {children}
      <ArrowIcon />
    </a>
  );
}

function cellContent(value: string | number) {
  if (typeof value === 'number') return <span className="mh-price">{inr(value)}</span>;
  if (value.startsWith('₹')) return <span className="mh-price">{value}</span>;
  return <span className="font-medium text-body">{value}</span>;
}

/**
 * FareList: semantic table on larger screens, label–value rows on mobile.
 * One continuous white surface, subtle rules, 52px rows, amounts right-aligned.
 */
function FareTable({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: (string | number)[][];
  caption: string;
}) {
  return (
    <>
      <div className="mh-fare-surface hidden sm:block">
        <table className="mh-fare-table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h} scope="col" className={i > 0 ? 'mh-num' : ''}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((value, j) =>
                  j === 0 ? (
                    <th key={j} scope="row">
                      {value}
                    </th>
                  ) : (
                    <td key={j} className="mh-num">
                      {cellContent(value)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mh-fare-surface sm:hidden">
        {rows.map((row, i) => (
          <div key={i} className={i > 0 ? 'border-t border-line' : ''}>
            {row.length === 2 ? (
              <div className="mh-fare-row">
                <span className="text-[15px] font-semibold leading-5 text-ink">{row[0]}</span>
                <span className="text-right">{cellContent(row[1])}</span>
              </div>
            ) : (
              <div className="px-4 py-3">
                <p className="text-[15px] font-semibold leading-5 text-ink">{row[0]}</p>
                <dl className="mt-1">
                  {row.slice(1).map((value, j) => (
                    <div
                      key={j}
                      className="flex min-h-11 items-center justify-between gap-4 border-t border-line py-1.5 text-sm leading-5 first:border-0"
                    >
                      <dt className="font-medium text-body">{head[j + 1]}</dt>
                      <dd className="text-right">{cellContent(value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function PlacesList({ places, columns = false }: { places: string[]; columns?: boolean }) {
  return <RouteLine places={places} columns={columns} />;
}

/** Local slab comparison: table on desktop, vehicle groups on mobile. */
function LocalSlabComparison() {
  const slabs = ['4 hours / 40 km', '6 hours / 60 km', '8 hours / 80 km'];
  const priceFor = (vehicle: string, slab: string) =>
    localSlabs.find((v) => v.vehicle === vehicle)?.rows.find((r) => r.slab === slab)?.price;

  return (
    <>
      <div className="mh-fare-surface hidden md:block">
        <table className="mh-fare-table">
          <caption className="sr-only">Local cab package fares by vehicle and slab</caption>
          <thead>
            <tr>
              <th scope="col">Package</th>
              {localSlabs.map((v) => (
                <th key={v.vehicle} scope="col" className="mh-num">
                  {v.vehicle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slabs.map((slab) => (
              <tr key={slab}>
                <th scope="row">{slab}</th>
                {localSlabs.map((v) => {
                  const price = priceFor(v.vehicle, slab);
                  return (
                    <td key={v.vehicle} className="mh-num">
                      {price ? cellContent(price) : cellContent('Ask on WhatsApp')}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <th scope="row">Extra km / extra hour</th>
              {localSlabs.map((v) => (
                <td key={v.vehicle} className="mh-num">
                  {v.vehicle === 'Innova Crysta'
                    ? cellContent('Ask on WhatsApp')
                    : cellContent(v.extra.replace('Extra km ', '').replace(', extra hour ', ' / '))}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {localSlabs.map((v) => (
          <article key={v.vehicle} className="mh-fare-surface">
            <h3 className="px-4 pb-1 pt-4 text-base font-semibold leading-6 text-ink">{v.vehicle}</h3>
            <dl>
              {slabs.map((slab) => {
                const price = priceFor(v.vehicle, slab);
                return (
                  <div key={slab} className="mh-fare-row border-t border-line">
                    <dt className="text-sm font-medium leading-5 text-body">{slab}</dt>
                    <dd className="text-right">
                      {price ? cellContent(price) : cellContent('Ask on WhatsApp')}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="border-t border-line px-4 py-3 text-sm font-medium leading-5 text-body">
              {v.extra}.
            </p>
          </article>
        ))}
      </div>
    </>
  );
}

function PackageCard({ pkg }: { pkg: PackageInfo }) {
  const img = photoImgProps(pkg.photo, CARD_SIZES);
  return (
    <article className="mh-package-card">
      <div className="mh-package-card__media">
        <TravelImage
          {...img}
          alt=""
          width={img.width ?? 960}
          height={img.height ?? 540}
          className={`aspect-[16/9] h-auto w-full object-cover ${pkg.photo.fit === 'contain' ? 'object-top' : 'object-center'}`}
          loading="lazy"
        />
      </div>
      <div className="mh-package-card__body-pad pt-4">
        <p className="mh-route-detail font-semibold text-brand-dark">{pkg.duration}</p>
        <p className="mh-support mt-0.5">Starts: {pkg.start}</p>
      </div>
      <div className="mh-package-card__body-pad pt-1.5">
        <h3 className="mh-card-title">
          <a href={`/packages/${pkg.slug}`}>{pkg.heading}</a>
        </h3>
        {pkg.subtitle && <p className="mh-route-detail mt-1">{pkg.subtitle}</p>}
      </div>
      <div className="mh-package-card__body-pad pt-3">
        {pkg.fromPrice ? (
          <FareBaseline
            amount={pkg.fromPrice}
            unit="per vehicle"
            small
            className="[&_.mh-fare-amount]:text-[1.75rem] [&_.mh-fare-amount]:leading-8"
          />
        ) : (
          <p className="text-lg font-[650] leading-7 text-brand-dark">Price on enquiry</p>
        )}
      </div>
      <p className="mh-package-card__body-pad mh-support pt-1.5">{pkg.charges}</p>
      {(pkg.cardPlaces ?? pkg.places) && (
        <div className="mh-package-card__body-pad pt-3">
          <p className="mh-places-covered-label">Places covered</p>
          <ul className="mh-place-chips">
            {(pkg.cardPlaces ?? pkg.places ?? []).slice(0, 5).map((place) => (
              <li key={place} className="mh-place-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>
                {place.split(',')[0]}
              </li>
            ))}
            {(pkg.places?.length ?? 0) > 5 && <li className="mh-place-chip mh-place-chip--more">+{(pkg.places?.length ?? 0) - 5} more</li>}
          </ul>
        </div>
      )}
      <div className="mh-package-card__body-pad mt-auto flex flex-col items-stretch gap-2 self-end pb-6 pt-4">
        <ArrowLink
          href={`/packages/${pkg.slug}`}
          ariaLabel={`View itinerary and fares for ${pkg.heading}`}
          className="w-full justify-center px-4"
        >
          View itinerary and fares
        </ArrowLink>
        <WaButton
          message={enquire(`the ${pkg.heading} (${pkg.duration})`)}
          label="WhatsApp"
          ariaLabel={`Enquire about ${pkg.heading} on WhatsApp`}
          className="w-full"
        />
      </div>
    </article>
  );
}

/* ---------------- Home ---------------- */

const fareIcons = {
  flight: 'M3 18l6-7-6-4 2-2 8 2 5-5a2 2 0 0 1 3 3l-5 5 2 8-2 2-4-6-6 6-3-2Z',
  local: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2',
  trip: 'M5 18h11a4 4 0 1 0 0-8H8a3 3 0 1 1 0-6h8M7 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM20 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
};

function AirportScene({ className = '' }: { className?: string }) {
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const scene = useRef<HTMLDivElement>(null);

  // Pause the airliner/terminal animation while the hero is offscreen;
  // the user's own pause choice is kept separately for the toggle state.
  useEffect(() => {
    const el = scene.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = userPaused || !inView;
  return (
    <div
      ref={scene}
      className={`mh-airport-art rounded-[24px] ${className}`}
      data-paused={paused}
    >
      <img
        className="mh-terminal aspect-[3/2] w-full object-cover object-center"
        src="/images/airport.webp"
        srcSet="/images/airport-small.webp 768w, /images/airport.webp 1536w"
        sizes="(min-width: 1208px) 572px, (min-width: 1024px) 49vw, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)"
        alt="Illustrative scene of a cab approaching an airport terminal at sunrise"
        width={1536}
        height={1024}
        fetchPriority="high"
        decoding="async"
      />
      <img
        className="mh-airliner w-[16%]"
        src="/airliner.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        width={400}
        height={133}
      />
      <button
        type="button"
        className="mh-motion-toggle min-h-11 min-w-11"
        onClick={() => setUserPaused(!userPaused)}
        aria-pressed={userPaused}
        aria-label={userPaused ? 'Play airport animation' : 'Pause airport animation'}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
          <path d={userPaused ? 'M5 3L17 10L5 17Z' : 'M5 3h3v14H5zM12 3h3v14h-3z'} />
        </svg>
      </button>
    </div>
  );
}


/* Desktop A booking hero + motion combo: letter-rise headline (1),
   rotating destination synced to the booking form (2). Route-draw (3)
   sits in the packages section below. Reduced motion = static. */
const ROTATING = [
  { slug: 'one-day-mysore', name: 'Mysore', photo: '/images/mysore-palace.webp', srcSet: '/images/mysore-palace-small.webp 768w, /images/mysore-palace.webp 1536w', caption: 'Mysore Palace (illustrative scene)' },
  { slug: 'coorg', name: 'Coorg', photo: '/images/coorg-coffee.webp', srcSet: '/images/coorg-coffee-small.webp 768w, /images/coorg-coffee.webp 1536w', caption: 'Coffee estate, Coorg (illustrative scene)' },
  { slug: 'chitradurga', name: 'Chitradurga', photo: '/images/client/chitradurga-12.webp', caption: 'Chitradurga Fort — photo shared by Mysuru Holidays Travels' },
  { slug: 'hampi', name: 'Hampi', photo: '/images/client/hampi-14.webp', caption: 'Stone chariot, Hampi — photo shared by Mysuru Holidays Travels' },
  { slug: 'murudeshwara-yana-jog-mirjan', name: 'Murudeshwara', photo: '/images/client/murudeshwara-yana-jog-14.webp', caption: 'Jog Falls — photo shared by Mysuru Holidays Travels' },
];

function BookingHero({ fareSummary }: { fareSummary: { icon: string; label: string; price: number; href: string }[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [pickup, setPickup] = useState('Bangalore');
  const [destination, setDestination] = useState(ROTATING[0].slug);
  const [date, setDate] = useState('');
  const [vehicle, setVehicle] = useState<string>(VEHICLES[0]);

  useEffect(() => {
    if (paused || touched) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % ROTATING.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [paused, touched]);

  useEffect(() => {
    if (!touched) setDestination(ROTATING[index].slug);
  }, [index, touched]);

  const current = ROTATING[index];
  const currentPkg = packages.find((pkg) => pkg.slug === current.slug);
  const selectedPkg = packages.find((pkg) => pkg.slug === destination);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const trip = selectedPkg ? selectedPkg.heading : destination;
    const lines = [
      `Hello ${BUSINESS}, I would like to book a cab.`,
      `Pickup city: ${pickup}`,
      `Destination / package: ${trip}`,
      date ? `Date: ${date}` : 'Date: to confirm',
      `Vehicle: ${vehicle}`,
      'Please confirm availability and the total fare, including any additional charges.',
    ];
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <section className="mh-booking-hero">
      {ROTATING.map((dest, i) => (
        <img
          key={dest.slug}
          className={`mh-booking-hero__bg mh-hero-slide ${i === 0 ? 'is-base' : ''} ${i === index ? 'is-active' : ''}`}
          src={dest.photo}
          srcSet={'srcSet' in dest ? dest.srcSet : undefined}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1536}
          height={1024}
          fetchPriority={i === 0 ? 'high' : undefined}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
      <div className="mh-booking-hero__scrim" aria-hidden="true" />
      <div className="mh-container mh-booking-hero__grid">
        <div className="mh-booking-hero__copy">
          <p className="mh-kicker mh-hero-in">BANGALORE &amp; MYSORE CAB SERVICES</p>
          <AnimatedHeading
            as="h1"
            immediate
            text="Cabs and tour packages with clear prices"
            className="mh-h1 mh-booking-hero__title"
            lines={[[{ text: 'Cabs & tour packages' }], [{ text: 'with clear prices' }]]}
          />
          <p className="mh-booking-hero__route" aria-live="off">
            Bangalore to{' '}
            <span key={current.slug} className="mh-rotating-pill">{current.name}</span>
            {currentPkg?.fromPrice ? (
              <span className="mh-booking-hero__from"> from <strong>{inr(currentPkg.fromPrice)}</strong> per vehicle</span>
            ) : (
              <span className="mh-booking-hero__from"> fare on enquiry</span>
            )}
          </p>
          <p className="mh-booking-hero__lead">
            Airport pickups and drops, local cabs and Bangalore-to-Bangalore tour packages.
            One-day Mysore from {inr(3999)} per vehicle.
          </p>
          <div className="mh-hero-ctas flex flex-wrap gap-3">
            <WaButton message={AIRPORT_MESSAGE} label="Enquire on WhatsApp" />
            <CallButton />
          </div>
          <ul className="mh-hero-chips" aria-label="Services">
            <li>Airport pickup &amp; drop</li>
            <li>Bangalore &amp; Mysore</li>
            <li>Per-vehicle fares</li>
          </ul>
          <div className="mh-hero-dots" role="group" aria-label="Hero destinations">
            {ROTATING.map((dest, i) => (
              <button
                key={dest.slug}
                type="button"
                className={i === index ? 'is-active' : ''}
                aria-label={`Show ${dest.name}`}
                aria-pressed={i === index}
                onClick={() => { setIndex(i); setTouched(false); }}
              >
                {dest.name}
              </button>
            ))}
          </div>
          <p key={current.slug} className="mh-hero-caption">{current.caption}</p>
        </div>

        <form
          className="mh-booking-card"
          onSubmit={submit}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-label="Book your cab"
        >
          <h2 className="mh-card-title">Book your cab</h2>
          <p className="mh-support mt-1">Check price &amp; book on WhatsApp. No advance needed to enquire.</p>
          <div className="mt-4 grid gap-3">
            <label className="mh-booking-field">
              <span>Pickup city</span>
              <select className="mh-input" value={pickup} onChange={(e) => setPickup(e.target.value)}>
                <option>Bangalore</option>
                <option>Mysore</option>
              </select>
            </label>
            <label className="mh-booking-field">
              <span>Destination / package</span>
              <select
                className="mh-input"
                value={destination}
                onChange={(e) => { setDestination(e.target.value); setTouched(true); }}
              >
                {packages.map((pkg) => (
                  <option key={pkg.slug} value={pkg.slug}>
                    {pkg.heading}{pkg.fromPrice ? ` — from ${inr(pkg.fromPrice)}` : ''}
                  </option>
                ))}
                <option value="airport">Bangalore airport pickup / drop</option>
                <option value="local">Local cab package</option>
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="mh-booking-field">
                <span>Date</span>
                <input className="mh-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
              <label className="mh-booking-field">
                <span>Vehicle</span>
                <select className="mh-input" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                  {VEHICLES.map((v) => <option key={v}>{v}</option>)}
                </select>
              </label>
            </div>
          </div>
          <button type="submit" className="mh-btn mh-btn-wa mt-4 min-h-12 w-full justify-center rounded-[13px]">
            Check price &amp; book on WhatsApp
          </button>
          <p className="mh-support mt-3 text-center">
            Or call <a href={PHONE_TEL} className="font-bold text-brand-dark underline underline-offset-4">{PHONE_DISPLAY}</a>
          </p>
        </form>
      </div>
      <div className="mh-container">
        <ul className="mh-quick-fares mh-booking-fares" aria-label="Starting fares">
          {fareSummary.map((fare, i) => (
            <li key={fare.href} className="mh-hero-in" style={{ animationDelay: `${200 + i * 110}ms` }}>
              <a href={fare.href} className="mh-home-fare-link min-h-14 py-2.5 lg:min-h-[4.25rem] lg:py-3.5">
                <span className="mh-home-fare-label">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round"><path d={fare.icon} /></svg>
                  {fare.label}
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span className="mh-fare-from">From</span>
                  <span className="mh-fare-amount mh-fare-amount-sm">{inr(fare.price)}</span>
                  <ArrowIcon />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Motion 3: dotted route draws itself, plane follows, price counts up.
   IntersectionObserver adds .is-in once; reduced motion shows final state. */
function RouteDraw() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [price, setPrice] = useState(3999);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPrice(3999); return; }
    let raf = 0; const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setPrice(Math.round(3999 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setPrice(0); raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  return (
    <div ref={ref} className={`mh-route-draw ${inView ? 'is-in' : ''}`} aria-label="Bangalore to Mysore, one-day trip from 3,999 rupees per vehicle">
      <div className="mh-route-draw__ends" aria-hidden="true">
        <span><strong>Bangalore</strong></span>
        <span className="mh-route-draw__price">One-day Mysore from {inr(price)}</span>
        <span><strong>Mysore</strong></span>
      </div>
      <svg viewBox="0 0 720 90" className="mh-route-draw__svg" aria-hidden="true" preserveAspectRatio="none">
        <path className="mh-route-draw__path" d="M20 70 C 200 10, 520 10, 700 62" fill="none" stroke="#a5410a" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
        <circle cx="20" cy="70" r="7" fill="#f47a31" stroke="#201b17" strokeWidth="2" />
        <circle cx="700" cy="62" r="7" fill="#f47a31" stroke="#201b17" strokeWidth="2" />
        <path className="mh-route-draw__plane" transform="translate(348 8) rotate(18 12 12)" fill="#a5410a" d={fareIcons.flight} />
      </svg>
    </div>
  );
}

/* Wow: animated Karnataka route map + package showcase + sticky WhatsApp */
const ROUTE_NODES = [
  { slug: 'one-day-mysore', name: 'Mysore', x: 560, y: 368 },
  { slug: 'coorg', name: 'Coorg', x: 372, y: 344 },
  { slug: 'hampi', name: 'Hampi', x: 528, y: 108 },
  { slug: 'chitradurga', name: 'Chitradurga', x: 612, y: 212 },
  { slug: 'murudeshwara-yana-jog-mirjan', name: 'Murudeshwara', x: 176, y: 168 },
];
const ROUTE_PATH = 'M724 322 C660 352 612 366 560 368 C492 370 430 360 372 344 C300 326 220 252 176 168 C148 112 420 82 528 108 C578 120 598 162 612 212 C626 254 678 292 724 322';

function WowRoute() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  useEffect(() => {
    setMotionOk(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="mh-wow-route" aria-label="Routes across Karnataka">
      <div className="mh-container">
        <p className="mh-kicker mh-wow-kicker">One cab. Whole Karnataka.</p>
        <AnimatedHeading text="Mysore to Murudeshwara, we drive the route" className="mh-h2 mh-wow-title" />
        <p className="mh-wow-lead">
          Palace mornings in Mysore, coffee hills in Coorg, stone chariots in Hampi, fort walls in
          Chitradurga and Jog Falls on the coast — pick a place, the fare is per vehicle.
        </p>
        <div ref={ref} className={`mh-route-map ${inView ? 'is-in' : ''}`}>
          <svg viewBox="0 0 900 420" role="img" aria-label="Stylised route map: Bangalore to Mysore, Coorg, Hampi, Chitradurga and Murudeshwara" preserveAspectRatio="xMidYMid meet">
            <path d={ROUTE_PATH} fill="none" stroke="rgb(255 255 255 / .14)" strokeWidth="7" strokeLinecap="round" />
            <path className="mh-route-map__line" d={ROUTE_PATH} fill="none" stroke="#f47a31" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 12" />
            <circle cx="724" cy="322" r="10" fill="#fff" stroke="#201b17" strokeWidth="3" />
            <text x="724" y="300" textAnchor="middle" className="mh-route-map__start">Bangalore</text>
            {ROUTE_NODES.map((node) => (
              <g key={node.slug}>
                <circle cx={node.x} cy={node.y} r="9" fill="#f47a31" stroke="#fff" strokeWidth="3" />
                <text x={node.x} y={node.y - 20} textAnchor="middle" className="mh-route-map__label">{node.name}</text>
              </g>
            ))}
            {motionOk && inView && (
              <circle r="7" fill="#fff" stroke="#a5410a" strokeWidth="3">
                <animateMotion dur="16s" repeatCount="indefinite" path={ROUTE_PATH} />
              </circle>
            )}
          </svg>
        </div>
        <ul className="mh-route-chips">
          {ROUTE_NODES.map((node) => {
            const pkg = packages.find((p) => p.slug === node.slug);
            return (
              <li key={node.slug}>
                <a href={`/packages/${node.slug}`}>
                  <strong>{node.name}</strong>
                  <span>{pkg?.fromPrice ? `from ${inr(pkg.fromPrice)}` : 'fare on enquiry'}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Showcase() {
  const track = useRef<HTMLDivElement>(null);
  const slugs = ['one-day-mysore', 'coorg', 'hampi', 'chitradurga', 'murudeshwara-yana-jog-mirjan', 'wayanad'];
  const items = slugs.map((s) => packages.find((p) => p.slug === s)).filter(Boolean) as PackageInfo[];
  const scrollBy = (dir: number) => track.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  return (
    <section className="mh-showcase" aria-label="Package showcase">
      <div className="mh-container mh-showcase__head">
        <div>
          <p className="mh-kicker">Package showcase</p>
          <AnimatedHeading text="Trips people ask for first" className="mh-h2" />
        </div>
        <div className="mh-showcase__nav">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous packages">←</button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next packages">→</button>
        </div>
      </div>
      <div ref={track} className="mh-showcase__track" tabIndex={0} aria-label="Scrollable package cards">
        {items.map((pkg) => (
          <article key={pkg.slug} className="mh-showcase-card">
            <a href={`/packages/${pkg.slug}`} className="mh-showcase-card__media" aria-label={`View ${pkg.heading}`}>
              <TravelImage src={pkg.photo.src} srcSet={pkg.photo.srcSet} sizes="(min-width: 1024px) 420px, 82vw" alt={pkg.photo.alt} width={pkg.photo.width} height={pkg.photo.height ?? 720} loading="eager" />
              <span className="mh-showcase-card__fare">{pkg.fromPrice ? `from ${inr(pkg.fromPrice)}` : 'fare on enquiry'}</span>
            </a>
            <div className="mh-showcase-card__body">
              <p className="mh-route-detail">{pkg.duration}</p>
              <h3 className="mh-card-title"><a href={`/packages/${pkg.slug}`}>{pkg.heading}</a></h3>
              <p className="mh-support">{(pkg.cardPlaces ?? pkg.places ?? []).slice(0, 4).join(' · ')}</p>
              <WaButton message={enquire(`the ${pkg.heading} (${pkg.duration})`)} label="WhatsApp" ariaLabel={`Enquire about ${pkg.heading} on WhatsApp`} className="w-full" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function StickyWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      href={wa(`Hello ${BUSINESS}, I want to enquire about a cab.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp to ${PHONE_DISPLAY}`}
      className={`mh-sticky-wa ${show ? 'is-show' : ''}`}
    >
      <span className="mh-sticky-wa__pulse" aria-hidden="true" />
      Chat on WhatsApp
    </a>
  );
}

export function HomePage() {
  const mysore = packages.find((p) => p.slug === 'one-day-mysore') ?? packages[0];
  const nandi = packages.find((p) => p.slug === 'nandi-hills-isha') ?? packages[4];
  const otherPackages = packages.filter(
    (p) => !['one-day-mysore', 'nandi-hills-isha'].includes(p.slug),
  );
  const airportFrom = airportPrices[0].price;
  const localFrom = localSlabs[0].rows[0].price;

  const fareSummary = [
    { icon: fareIcons.flight, label: 'Airport Sedan', price: airportFrom, href: '/airport-cabs' },
    { icon: fareIcons.local, label: 'Local cab · 4 hrs / 40 km', price: localFrom, href: '/local-packages' },
    { icon: fareIcons.trip, label: 'One-day Mysore trip', price: mysore.fromPrice ?? 3999, href: '/packages/one-day-mysore' },
  ];

  return (
    <>
      <BookingHero fareSummary={fareSummary} />
      <WowRoute />
      <Showcase />
      <StickyWhatsApp />

      {/* 1. Airport cabs */}
      <Section title="Bangalore airport cab fares">
        <div className="grid items-start gap-6 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-3">
            <FareTable
              caption="Bangalore airport cab fares by vehicle"
              head={['Vehicle', 'Airport pickup / drop']}
              rows={[
                ...airportPrices.map((p) => [p.vehicle, p.price] as (string | number)[]),
                ['Tempo Traveller', 'Price on enquiry'],
              ]}
            />
            <p className="mh-support mt-3">
              Prices are per vehicle. Confirm the total fare, including any additional charges,
              when you enquire.
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="max-w-[62ch]">
              Share your flight time, terminal and pickup or drop location on WhatsApp to check
              availability.
            </p>
            <WaRow className="mt-4" message={AIRPORT_MESSAGE}>
              <ArrowLink href="/airport-cabs">Airport cab details</ArrowLink>
            </WaRow>
          </div>
        </div>
      </Section>

      {/* 2. Local packages */}
      <div className="border-y border-line bg-white">
        <Section title="Local cab packages">
          <p className="mb-6 max-w-[62ch]">
            Choose 4 hours / 40 km, 6 hours / 60 km or 8 hours / 80 km. The same local packages
            are available in Bangalore and Mysore.
          </p>
          <LocalSlabComparison />
          <WaRow className="mt-6" message={enquire('a local cab package in Bangalore or Mysore')}>
            <ArrowLink href="/local-packages">Local package details</ArrowLink>
          </WaRow>
        </Section>
      </div>

      {/* 3. One-day Mysore */}
      <Section title="One-day Mysore trip from Bangalore">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <PhotoFigure photo={clientGalleries['one-day-mysore'][0]} />
          <div>
            <FareBaseline amount={mysore.fromPrice ?? 3999} unit="per vehicle" />
            <p className="mh-route-detail mt-1">1 day, Bangalore to Bangalore</p>
            <div className="mt-5">{mysore.places && <PlacesList places={mysore.places} />}</div>
            <dl className="mh-fare-surface mt-6">
              {mysore.priceRows?.map((row, i) => (
                <div key={row.vehicle} className={`mh-fare-row ${i > 0 ? 'border-t border-line' : ''}`}>
                  <dt className="text-[15px] font-semibold leading-5 text-ink">{row.vehicle}</dt>
                  <dd>{cellContent(row.options[0].price)}</dd>
                </div>
              ))}
            </dl>
            <p className="mh-support mt-3">{mysore.charges}</p>
            <WaRow className="mt-5" message={enquire('the one-day Mysore trip from Bangalore')}>
              <ArrowLink href="/packages/one-day-mysore">View itinerary and fares</ArrowLink>
            </WaRow>
          </div>
        </div>
      </Section>

      {/* 4. Vehicle hire costs */}
      <div className="border-y border-line bg-white">
        <Section title="Vehicle hire costs">
          <p className="mb-6 max-w-[62ch]">
            Hire a vehicle for 2 to 10 days and set your own route. The per-day rate and the total
            for the full hire are shown separately. Driver bata, toll and parking are separate
            from these prices.
          </p>
          <FareTable
            caption="Vehicle hire rates per day and totals for 2 and 10 days"
            head={['Vehicle', 'Per day', '2 days total', '10 days total']}
            rows={fleet.map((v, i) => [
              v.vehicle,
              `${inr(v.hirePerDay)} / day`,
              hireTable[0].prices[i],
              hireTable[hireTable.length - 1].prices[i],
            ])}
          />
          <WaRow className="mt-6" message={enquire('vehicle hire for a few days')}>
            <ArrowLink href="/fleet">All hire durations and vehicle rates</ArrowLink>
          </WaRow>
        </Section>
      </div>

      {/* 5. Bangalore one-day packages */}
      <Section title="Bangalore one-day packages">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <h3 className="mh-card-title">{nandi.heading}</h3>
            <p className="mt-2 max-w-[62ch]">{nandi.summary}</p>
            <FareBaseline className="mt-3" amount={nandi.fromPrice ?? 5499} unit="per vehicle" />
            <dl className="mh-fare-surface mt-4">
              {nandi.priceRows?.map((row, i) => (
                <div key={row.vehicle} className={`mh-fare-row ${i > 0 ? 'border-t border-line' : ''}`}>
                  <dt className="text-[15px] font-semibold leading-5 text-ink">{row.vehicle}</dt>
                  <dd>{cellContent(row.options[0].price)}</dd>
                </div>
              ))}
            </dl>
            <p className="mh-support mt-3">{nandi.charges}</p>
            <div className="mt-5">{nandi.places && <PlacesList places={nandi.places} />}</div>
            <WaRow
              className="mt-5"
              message={enquire('the one-day Nandi Hills and Isha Foundation trip from Bangalore')}
            >
              <ArrowLink href="/packages/nandi-hills-isha">View itinerary and fares</ArrowLink>
            </WaRow>
          </div>
          <PhotoFigure photo={clientGalleries['nandi-hills-isha'][2]} />
        </div>
      </Section>

      {/* 6. Other tour packages */}
      <div className="border-t border-line bg-white">
        <Section title="Other tour packages">
          <RouteDraw />
          <div className="mh-package-grid">
            {otherPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
          <p className="mt-8 max-w-[62ch]">
            Packages with listed vehicle prices show them on their page; the rest are priced on enquiry. Pondicherry, Rameshwaram, Badami, Gokarna and other destinations without a listed package are priced on enquiry.
          </p>
          <p className="mt-4">
            <ArrowLink href="/destinations">See more destinations</ArrowLink>
          </p>
        </Section>
      </div>
      {/* Payment summary — full QR + UTR form on /contact#payment */}
      <Section
        kicker="Payment"
        title="Pay by UPI"
        intro="Fare agreed on WhatsApp? Pay by UPI QR, then send the UTR number so we can match your payment."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ArrowLink href="/contact#payment">Pay / enter UTR</ArrowLink>
          <WaButton
            message={`Hello ${BUSINESS}, I have made a payment. My amount, name, trip and UTR number are:`}
            label="Send UTR on WhatsApp"
          />
        </div>
      </Section>
    </>
  );
}

/* ---------------- Airport ---------------- */

const airportFaqs = [
  {
    q: 'What should I send to book an airport cab?',
    a: 'Send your flight time, terminal, pickup or drop location, travel date and how many people are travelling. Availability and the total fare are confirmed in that WhatsApp conversation.',
  },
  {
    q: 'What does the Bangalore airport cab cost?',
    a: `Sedan ${inr(airportPrices[0].price)}, Maruti Ertiga ${inr(airportPrices[1].price)} and Innova Crysta ${inr(airportPrices[2].price)}. Prices are per vehicle.`,
  },
  {
    q: 'Are there any additional charges?',
    a: 'Ask for the total fare, including any additional charges, when you enquire, so the full amount is clear before you travel.',
  },
  {
    q: 'Can I book a Tempo Traveller for an airport group pickup?',
    a: 'A Tempo Traveller airport fare is given on enquiry. Message your group size, flight time and pickup or drop location on WhatsApp.',
  },
];

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mh-faq divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="mh-faq-item py-2">
          <summary className="mh-faq-q mh-card-title cursor-pointer py-3">{f.q}</summary>
          <p className="mh-faq-a mt-1 max-w-[62ch] pb-4">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function AirportPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/airport-cabs', label: 'Airport cabs' }]} />
      <PageIntro
        title="Bangalore airport pickup and drop"
        intro="Share your flight time, terminal and pickup or drop location on WhatsApp to check availability."
      >
        <FareBaseline className="mt-4" amount={airportPrices[0].price} unit="per vehicle" />
      </PageIntro>
      <section className="mh-container pb-10 lg:pb-14">
        <AnimatedHeading text="Vehicle fares" className="mh-h2" />
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-3">
            <FareTable
              caption="Bangalore airport pickup and drop fares by vehicle"
              head={['Vehicle', 'Airport pickup / drop']}
              rows={[
                ...airportPrices.map((p) => [p.vehicle, p.price] as (string | number)[]),
                ['Tempo Traveller', 'Price on enquiry'],
              ]}
            />
            <div className="mt-4 space-y-2">
              <p className="mh-support">Prices are per vehicle for the airport pickup or drop you book.</p>
              <p className="mh-support">
                Confirm the total fare, including any additional charges, on WhatsApp before you
                travel.
              </p>
              <p className="mh-support">
                Tempo Traveller airport fares are given on enquiry for group pickups.
              </p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="mh-card-title">Book your airport cab</h3>
            <p className="mt-2 max-w-[62ch]">
              Send your flight time, terminal and pickup or drop location, and availability and
              the total fare are confirmed in the same conversation.
            </p>
            <WaRow className="mt-5" message={AIRPORT_MESSAGE} />
            <p className="mt-3 hidden lg:block">
              <CallButton />
            </p>
          </div>
        </div>
        <PhotoFigure
          photo={photos.airport}
          className="mt-10"
          aspect="aspect-[16/9]"
          width={1536}
          height={1024}
          sizes={FIGURE_FULL_SIZES}
        />
      </section>
      <div className="border-t border-line bg-white">
        <Section title="Airport cab questions">
          <div className="max-w-3xl">
            <FaqList items={airportFaqs} />
          </div>
        </Section>
      </div>
    </>
  );
}

/* ---------------- Local ---------------- */

export function LocalPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/local-packages', label: 'Local packages' }]} />
      <PageIntro
        title="Local cab packages in Bangalore and Mysore"
        intro="Choose 4 hours / 40 km, 6 hours / 60 km or 8 hours / 80 km."
        detail="Prices are per vehicle for the listed trip duration, in Bangalore and Mysore. Extra kilometres and extra hours are charged at the rates shown with each vehicle."
      />
      <section className="mh-container pb-10 lg:pb-14">
        <h2 className="sr-only">Package fares</h2>
        <LocalSlabComparison />
        <Note>
          Innova Crysta is listed for the 8 hours / 80 km package. For other Innova Crysta
          packages and its extra km and extra hour charges, ask on WhatsApp.
        </Note>
        <WaRow
          className="mt-6"
          message={`Hello ${BUSINESS}, I would like to enquire about a local cab package in Bangalore or Mysore. My city, package duration and pickup location are:`}
        />
        <PhotoFigure
          photo={photos.bangaloreLocal}
          className="mt-10"
          aspect="aspect-[16/9]"
          width={1536}
          height={1024}
          sizes={FIGURE_FULL_SIZES}
        />
      </section>
      <div className="border-t border-line bg-white">
        <Section title="Local package questions">
          <div className="max-w-3xl">
            <FaqList
              items={[
                {
                  q: 'Are the same packages available in Mysore?',
                  a: 'Yes, the same local packages are available in Bangalore and Mysore. Mention your city and pickup location when you enquire.',
                },
                {
                  q: 'What happens if I travel more than the package kilometres or hours?',
                  a: 'Extra kilometres and extra hours are charged at the rates shown for your vehicle. Confirm the total fare, including any additional charges, on WhatsApp.',
                },
                {
                  q: 'How do I book a local package?',
                  a: `Call or message ${PHONE_DISPLAY} on WhatsApp with your city, travel date, pickup location and the package you want.`,
                },
              ]}
            />
          </div>
        </Section>
      </div>
    </>
  );
}

/* ---------------- Packages index + detail ---------------- */

const lengths = ['All trips', 'Day trips', 'Multi-day'] as const;

export function PackagesPage() {
  const [length, setLength] = useState<(typeof lengths)[number]>('All trips');
  const visible = packages.filter((pkg) => length === 'All trips' || pkg.tripLength === length);
  return (
    <>
      <Breadcrumbs trail={[{ href: '/packages', label: 'Packages' }]} />
      <PageIntro
        title="Tour packages from Bangalore and Mysore"
        intro="Compare cab fares by trip and vehicle. Check each trip for pickup cities and extra charges."
        detail="Prices are per vehicle for the listed trip duration."
      />
      <section className="mh-container pb-12 lg:pb-16">
        <h2 className="sr-only">All tour packages</h2>
        <div className="mh-trip-filter" role="group" aria-label="Filter by trip length">
          {lengths.map((item) => (
            <button type="button" key={item} aria-pressed={length === item}
              onClick={() => setLength(item)}>{item}</button>
          ))}
          <span className="sr-only" role="status">{visible.length} trips shown</span>
        </div>
        <div className="mh-package-grid">
          {visible.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
        <Note className="mt-8">
          Destinations without a priced package, including Pondicherry, Rameshwaram, Badami and
          Pattadakal and Gokarna and Murudeshwara, are on the{' '}
          <a href="/destinations" className="mh-link">
            destinations page
          </a>{' '}
          and priced on enquiry.
        </Note>
      </section>
    </>
  );
}

function packageCover(pkg: PackageInfo): { included: string[]; separate: string[] } | null {
  switch (pkg.slug) {
    case 'one-day-mysore':
      return {
        included: ['Vehicle for the one-day Bangalore to Bangalore trip'],
        separate: ['Ask which charges are included in the fare for your travel date'],
      };
    case 'coorg':
      return {
        included: ['Vehicle and driver for the two-day or three-day Bangalore return trip you choose'],
        separate: [
          'Toll and parking',
          'Your stay, which you arrange separately',
          'A Mysore pickup: ask for its fare, as the Bangalore return fares may not apply',
        ],
      };
    case 'chikmagalur':
      return {
        included: ['Vehicle for the trip duration you choose, at the fares shown above'],
        separate: [
          'Toll and parking',
          'Local jeep stretches at Jhari Falls and Hebbe Falls: confirm the cost when you enquire',
          'Stay arrangements: confirm what is included when you enquire',
        ],
      };
    case 'goa':
      return {
        included: ['Vehicle for the three-day or five-day trip you choose'],
        separate: ['Toll and parking', 'Stay arrangements: confirm when you enquire'],
      };
    default:
      return pkg.priceRows
        ? {
            included: [`Vehicle for the ${pkg.duration.toLowerCase()} trip, at the fares shown above`],
            separate: [pkg.charges, 'Stay and entry tickets, unless confirmed on WhatsApp'],
          }
        : null;
  }
}

function packageFaqs(pkg: PackageInfo): { q: string; a: string }[] {
  const booking = {
    q: 'How do I book this package?',
    a: `Call or message ${PHONE_DISPLAY} on WhatsApp with your travel date, pickup location and group size. Availability, vehicle and the total fare are confirmed in that conversation.`,
  };
  switch (pkg.slug) {
    case 'one-day-mysore':
      return [
        {
          q: 'Where does this trip start?',
          a: 'This trip runs Bangalore to Bangalore. Mention your pickup location in Bangalore when you enquire.',
        },
        {
          q: 'Which charges are included in the fare?',
          a: 'Ask which charges are included in the fare for your travel date, so the total is clear before you book.',
        },
        booking,
      ];
    case 'coorg':
      return [
        {
          q: 'Can I start from Mysore instead of Bangalore?',
          a: 'A Mysore pickup may be possible. The fares shown are for the standard Bangalore return trip, so ask for the Mysore pickup fare rather than assuming the same price.',
        },
        {
          q: 'Are toll and parking included?',
          a: 'Toll and parking are separate from the fare. Your stay is arranged by you separately.',
        },
        booking,
      ];
    case 'chikmagalur':
      return [
        {
          q: 'Where does this trip start?',
          a: 'This trip runs Bangalore to Bangalore. Mention your pickup location in Bangalore when you enquire.',
        },
        {
          q: 'Are toll and parking included?',
          a: 'Toll and parking are separate from the fare. The Jhari Falls and Hebbe Falls stretches are done by local jeep at the spot; confirm that cost when you enquire.',
        },
        booking,
      ];
    case 'goa':
      return [
        {
          q: 'How are the Goa fares priced?',
          a: 'Fares are for the full three-day or five-day trip you choose, per vehicle. Tell us which part of Goa you are staying in, and the route for each day is fixed on WhatsApp before you travel.',
        },
        {
          q: 'Are toll and parking included?',
          a: 'Toll and parking are separate from the fare. Confirm stay arrangements when you enquire.',
        },
        booking,
      ];
    default:
      return [
        {
          q: 'Where does this trip start?',
          a:
            pkg.slug === 'mysore-waterfalls'
              ? 'This trip starts on the Mysore side. Mention your pickup location when you enquire.'
              : 'This trip runs Bangalore to Bangalore. Mention your pickup location in Bangalore when you enquire.',
        },
        pkg.priceRows
          ? {
              q: 'Are toll, parking and driver bata included?',
              a: pkg.charges,
            }
          : {
              q: 'How do I get a quote?',
              a: 'Send your date, pickup point and group size on WhatsApp for a quote, including any additional charges.',
            },
        booking,
      ];
  }
}

export function PackagePage({ pkg }: { pkg: PackageInfo }) {
  const labels = pkg.priceRows?.[0]?.options.map((o) => o.label) ?? [];
  const cover = packageCover(pkg);
  const isChikmagalur = pkg.slug === 'chikmagalur';
  const keyPlaces = isChikmagalur
    ? [
        'Shravanabelagola',
        'Belavadi Veera Narayana Temple',
        'Mullayanagiri Peak',
        'Seethalayyanagiri',
        'Baba Budangiri',
        'Manikyadhara Falls',
        'Jhari Falls by local jeep',
        'Coffee plantation',
        'Hirekolale Lake',
        'Kemmanagundi, Z Point',
        'Kallathigiri Falls',
        'Amriteshwara Temple, Amruthapura',
      ]
    : pkg.places;

  return (
    <>
      <Breadcrumbs
        trail={[
          { href: '/packages', label: 'Packages' },
          { href: `/packages/${pkg.slug}`, label: pkg.heading },
        ]}
      />
      <section className="mh-container pb-8 pt-4 lg:pb-10">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <p className="mh-route-detail">{pkg.duration}</p>
            <AnimatedHeading as="h1" immediate text={pkg.heading} className={`mh-h1 mt-2 ${pkg.heading.length > 38 ? 'mh-h1-long' : ''}`} />
            {pkg.subtitle && (
              <p className="mt-2 text-lg font-medium leading-7 text-body">{pkg.subtitle}</p>
            )}
            <div className="mt-5">
              {pkg.fromPrice ? (
                <FareBaseline amount={pkg.fromPrice} unit="per vehicle" />
              ) : (
                <p className="text-2xl font-[650] leading-8 text-brand-dark">Price on enquiry</p>
              )}
            </div>
            <p className="mt-4 max-w-[62ch]">{pkg.summary}</p>
            <p className="mh-support mt-3 max-w-[62ch]">{pkg.charges}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="hidden lg:inline-flex">
                <WaButton
                  message={enquire(`the ${pkg.heading} (${pkg.duration})`)}
                  label="Enquire on WhatsApp"
                  ariaLabel={`Enquire about ${pkg.heading} on WhatsApp`}
                />
              </span>
              {pkg.priceRows && <ArrowLink href="#vehicle-fares">Compare vehicle fares</ArrowLink>}
              <ArrowLink href="/contact#payment">Pay by UPI</ArrowLink>
            </div>
          </div>
          <PhotoFigure photo={pkg.photo} aspect={pkg.photo.fit === 'contain' ? 'aspect-[4/3]' : 'aspect-[16/9]'} width={1536} height={1024} eager />
        </div>
      </section>

      {pkg.priceRows && (
        <div className="border-y border-line bg-white">
          <Section id="vehicle-fares" title="Vehicle fares">
            <FareTable
              caption={`Vehicle fares for ${pkg.heading}`}
              head={['Vehicle', ...labels]}
              rows={pkg.priceRows.map((r) => [r.vehicle, ...r.options.map((o) => o.price)])}
            />
            <p className="mh-support mt-3 max-w-[62ch]">
              Prices are per vehicle for the listed trip duration. {pkg.charges}
            </p>
          </Section>
        </div>
      )}

      {keyPlaces && (
        <Section title="Places covered">
          <PlacesList places={keyPlaces} columns />
          <p className="mh-support mt-4 max-w-[62ch]">
            Places covered depend on the number of days and time available. The final list for
            your trip is confirmed on WhatsApp before you travel.
          </p>
        </Section>
      )}


      {clientGalleries[pkg.slug] && (
        <Section title="Places in pictures">
          <p className="mh-support mb-5 max-w-[62ch]">
            Photos shared by Mysuru Holidays Travels for this trip.
          </p>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {clientGalleries[pkg.slug].map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-[16px] border border-line bg-white">
                <TravelImage
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className={`${photo.fit === 'contain' && (photo.height ?? 0) > photo.width ? 'aspect-[3/4]' : 'aspect-[4/3]'} h-auto w-full ${photo.fit === 'contain' ? 'object-contain bg-[#faf6ef]' : 'object-cover'}`}
                />
                <figcaption className="px-3 py-2 text-[13px] leading-5 text-body">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {isChikmagalur && pkg.places && (
        <div className="border-y border-line bg-white">
          <Section title="Day-wise itinerary">
            <ol className="space-y-4">
              {pkg.places.map((day) => {
                const [label, ...rest] = day.split(': ');
                return (
                  <li key={day} className="grid gap-1 border-b border-line pb-4 sm:grid-cols-4 sm:gap-6">
                    <h3 className="text-base font-semibold leading-6 text-ink">{label}</h3>
                    <p className="max-w-[62ch] sm:col-span-3">{rest.join(': ')}</p>
                  </li>
                );
              })}
            </ol>
            <p className="mh-support mt-4">Pick day 3 option A or option B when you enquire.</p>
          </Section>
        </div>
      )}

      {cover && (
        <Section title="What the fare covers">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mh-card-title">Included in the quoted fare</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {cover.included.map((item) => (
                  <li key={item} className="max-w-[62ch]">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mh-card-title">Separate or to confirm</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {cover.separate.map((item) => (
                  <li key={item} className="max-w-[62ch]">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      <div className="border-y border-line bg-white">
        <Section title="Package questions">
          <div className="max-w-3xl">
            <FaqList items={packageFaqs(pkg)} />
          </div>
        </Section>
      </div>

      <Section title="Related packages">
        <div className="mh-package-grid">
          {packages
            .filter((p) => p.slug !== pkg.slug)
            .sort((x, y) => Number(y.tripLength === pkg.tripLength) - Number(x.tripLength === pkg.tripLength))
            .slice(0, 3)
            .map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
        </div>
      </Section>
    </>
  );
}

/* ---------------- Destinations ---------------- */

export function DestinationsPage() {
  const mysore = packages.find((pkg) => pkg.slug === 'one-day-mysore') ?? packages[0];
  const mysorePhoto = clientGalleries['one-day-mysore'][0];
  const mysoreImg = photoImgProps(mysorePhoto, DESTINATION_SIZES);
  return (
    <>
      <Breadcrumbs trail={[{ href: '/destinations', label: 'Destinations' }]} />
      <PageIntro
        title="More destinations from Bangalore and Mysore"
        intro="Send your destination, travel dates and group size on WhatsApp for a cab fare."
        detail="Fares for these destinations depend on your dates, number of days and vehicle, so they are quoted on enquiry. Mysore, Coorg, Ooty, Wayanad, Tirupati and other priced packages are on the packages page."
      />
      <section className="mh-container pb-12 lg:pb-16">
        <h2 className="sr-only">Mysore day trip and destinations priced on enquiry</h2>
        <p className="mb-6"><ArrowLink href="/packages">See priced tour packages</ArrowLink></p>
        <div className="mh-package-grid mh-destination-grid">
          <article className="mh-destination-card">
            <TravelImage
              {...mysoreImg}
              alt={mysorePhoto.alt}
              width={mysoreImg.width ?? 1536}
              height={mysoreImg.height ?? 1024}
              className="aspect-[16/9] h-auto w-full object-cover object-center"
              loading="lazy"
            />
            <div className="flex flex-1 flex-col p-5">
              <h3 className="mh-card-title">Mysore</h3>
              <p className="mh-support mt-1.5">
                Mysore Palace, Chamundi Hills, the zoo and KRS Dam on a one-day trip from
                Bangalore.
              </p>
              <FareBaseline
                className="mt-3"
                amount={mysore.fromPrice ?? 3999}
                unit="per vehicle"
                small
              />
              <p className="mh-support mt-1.5">{mysore.charges}</p>
              <div className="mt-auto flex flex-col gap-2 pt-4">
                <ArrowLink
                  href="/packages/one-day-mysore"
                  ariaLabel="View itinerary and fares for the one-day Mysore trip"
                  className="w-full justify-center px-4"
                >
                  View itinerary and fares
                </ArrowLink>
                <WaButton
                  message={enquire('the one-day Mysore trip from Bangalore')}
                  label="WhatsApp"
                  ariaLabel="Enquire about the one-day Mysore trip on WhatsApp"
                  className="w-full"
                />
              </div>
            </div>
          </article>
          {destinations.map((d) => (
            <article key={d.name} className="mh-destination-card">
              <TravelImage
                {...photoImgProps(d.photo, DESTINATION_SIZES)}
                alt={d.photo.alt}
                width={d.photo.width}
                height={d.photo.height ?? 540}
                className="aspect-[16/9] h-auto w-full object-cover object-center"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mh-card-title">{d.name}</h3>
                <p className="mh-support mt-1.5">{d.line}</p>
                <div className="mt-auto pt-4">
                  <WaButton
                    message={enquire(`a cab trip to ${d.name} from Bangalore or Mysore`)}
                    label="Get fare on WhatsApp"
                    ariaLabel={`Get fare for ${d.name} on WhatsApp`}
                    className="w-full"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mh-card-title">Andaman and Manali</h2>
            <p className="mh-support mt-2">
              Ask about Andaman and Manali trips with your travel dates and group size.
            </p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {enquireOnlyDomestic.map((name) => (
                <li key={name} className="flex items-center justify-between gap-4 py-1.5">
                  <span className="font-semibold text-ink">{name}</span>
                  <a
                    href={wa(enquire(`a trip to ${name}`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get fare for ${name} on WhatsApp`}
                    className="mh-arrow-link"
                  >
                    Get fare on WhatsApp
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mh-card-title">Trips abroad</h2>
            <p className="mh-support mt-2">
              Enquire about these destinations and we will tell you what can be arranged and at
              what price.
            </p>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {enquireOnlyInternational.map((name) => (
                <li key={name} className="border-b border-line">
                  <a
                    href={wa(enquire(`a trip to ${name}`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about a trip to ${name} on WhatsApp`}
                    className="flex min-h-12 items-center justify-between gap-2 font-semibold text-ink transition-colors hover:text-brand-darker"
                  >
                    {name}
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p>Have a destination in mind that is not listed?</p>
          <WaButton
            message={`Hello ${BUSINESS}, I would like to enquire about a cab trip to:`}
            label="Get fare on WhatsApp"
          />
        </div>
      </section>
    </>
  );
}

/* ---------------- Fleet ---------------- */

const vehicleUse: Record<string, string> = {
  Sedan: 'Airport pickup and drop, local packages and day trips for a couple or a small family.',
  'Maruti Ertiga': 'Family trips where you want more room than a Sedan, at a lower fare than the Innova Crysta.',
  'Innova Crysta': 'Longer drives and hill roads, including Coorg, Chikmagalur, Goa and multi-day hire.',
  'Tempo Traveller': 'Group tours, family groups and pilgrimage trips where everyone travels together.',
};

export function FleetPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/fleet', label: 'Vehicles and hire' }]} />
      <PageIntro
        title="Cab and vehicle hire rates"
        intro="Compare airport, local and multi-day hire rates for each vehicle."
        detail="Tell us your group size and trip on WhatsApp, and we will confirm which vehicle fits before you book."
      />
      <section className="mh-container pb-10 lg:pb-14">
        <AnimatedHeading text="Rates by vehicle" className="mh-h2" />
        <div className="mt-6">
          <FareTable
            caption="Airport, local and multi-day hire rates by vehicle"
            head={['Vehicle', 'Airport pickup / drop', 'Local 8 hrs / 80 km', 'Multi-day hire, per day']}
            rows={fleet.map((v) => [
              v.vehicle,
              v.airport ?? 'Price on enquiry',
              v.local8h ?? 'Price on enquiry',
              `${inr(v.hirePerDay)} / day`,
            ])}
          />
        </div>
        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {fleet.map((v, i) => (
            <article key={v.vehicle} className="border-t-2 border-ink pt-4">
              <h3 className="mh-card-title">{v.vehicle}</h3>
              <p className="mt-2 max-w-[62ch]">{vehicleUse[v.vehicle]}</p>
              <p className="mt-3 tabular-nums">
                Multi-day hire{' '}
                <span className="mh-price">{inr(v.hirePerDay)} per day</span>
                <span className="text-body">
                  {' '}
                  · 2 days total {inr(hireTable[0].prices[i])} · 10 days total{' '}
                  {inr(hireTable[hireTable.length - 1].prices[i])}
                </span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <Section title="Vehicle hire totals, 2 to 10 days">
          <p className="mb-6 max-w-[62ch]">
            These are totals for the full hire duration, not per-day rates. Driver bata, toll and
            parking are separate from these prices.
          </p>
          <FareTable
            caption="Total vehicle hire prices for 2 to 10 days"
            head={['Duration', ...VEHICLES]}
            rows={hireTable.map((r) => [`${r.days} days total`, ...r.prices])}
          />
          <Note>
            Driver bata is the driver allowance for food and stay on multi-day trips. It is charged
            separate from the vehicle price on 2 to 10 day hire. Ask for the bata amount for your
            trip when you enquire, so the full cost is clear before you start.
          </Note>
          <WaRow className="mt-6" message={enquire('vehicle hire for a few days')} />
        </Section>
      </div>
    </>
  );
}

/* ---------------- About ---------------- */

export function AboutPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/about', label: 'About' }]} />
      <PageIntro
        title="About Mysuru Holidays Travels"
        intro="Mysuru Holidays Travels arranges Bangalore airport pickup and drop, local cab packages in Bangalore and Mysore, and tour packages from Bangalore."
      />
      <section className="mh-container pb-12 lg:pb-16">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-5">
            <p className="max-w-[62ch]">
              Package trips listed on this site mostly run Bangalore to Bangalore, including
              one-day Mysore, Nandi Hills, Coorg, Ooty, Wayanad, Shimoga, Udupi, Tirupati,
              Dharmasthala, Chikmagalur and Goa, with vehicle prices on each package page. Other
              destinations, such as Pondicherry, Rameshwaram, Badami and Gokarna, are priced on
              enquiry.
            </p>
            <p className="max-w-[62ch]">
              Vehicles are Sedan, Maruti Ertiga, Innova Crysta and Tempo Traveller, for group,
              honeymoon, solo and family trips. Fares are printed on the package and rate pages;
              toll and parking are separate where stated, and driver bata is separate on multi-day
              hire. Once a fare is agreed on WhatsApp, payment can be made by UPI QR on the
              contact page.
            </p>
            <p className="max-w-[62ch]">
              To enquire, call or message{' '}
              <a href={PHONE_TEL} className="mh-link tabular-nums">
                {PHONE_DISPLAY}
              </a>{' '}
              on WhatsApp with your trip, travel date and pickup location.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <WaButton
                message={`Hello ${BUSINESS}, I would like to enquire about a trip.`}
                label="Enquire on WhatsApp"
              />
              <span className="hidden lg:inline-flex">
                <CallButton />
              </span>
            </div>
          </div>
          <PhotoFigure photo={photos.airportPoster} />
        </div>
      </section>
    </>
  );
}

/* ---------------- FAQ ---------------- */

export function FaqPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/faq', label: 'FAQ' }]} />
      <PageIntro
        title="Questions about fares, toll, parking and driver bata"
        intro="Answers use the same fares printed on the package and rate pages. If your question is not covered here, ask on WhatsApp."
      />
      <section className="mh-container max-w-3xl pb-12 lg:pb-16">
        <h2 className="sr-only">Frequently asked questions</h2>
        <FaqList items={faqs} />
        <div className="mt-8 flex flex-wrap gap-3">
          <WaButton
            message={`Hello ${BUSINESS}, I have a question about a trip.`}
            label="Ask on WhatsApp"
          />
          <span className="hidden lg:inline-flex">
            <CallButton />
          </span>
        </div>
      </section>
    </>
  );
}

/* ---------------- 404 ---------------- */

export function NotFoundPage() {
  return (
    <section className="mh-container max-w-3xl py-16 text-center lg:py-20">
      <img src="/logo.svg" alt="Mysuru Holidays logo" className="mx-auto h-16 w-auto" width={992} height={431} />
      <AnimatedHeading as="h1" immediate text="Page not found" className="mh-h1 mt-8" />
      <p className="mx-auto mt-4 max-w-[62ch]">
        The page you asked for does not exist. Airport cabs, local packages and tour packages are
        linked from the home page, or call us and say where you want to go.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <WaButton
          message={`Hello ${BUSINESS}, I would like to enquire about a trip.`}
          label="Enquire on WhatsApp"
        />
        <a href="/" className="mh-btn mh-btn-call">
          Go to home page
        </a>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

const tripTypes = [
  'Bangalore airport pickup / drop',
  'Local cab package in Bangalore or Mysore',
  'Tour package',
  'Vehicle hire for 2 to 10 days',
  'Another destination or trip',
] as const;

type TripType = (typeof tripTypes)[number];

export function ContactPage() {
  const [tripType, setTripType] = useState<TripType | ''>('');
  const [travelDate, setTravelDate] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [packageName, setPackageName] = useState('');
  const [passengers, setPassengers] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fallbackUrl, setFallbackUrl] = useState('');
  const formRef = useRef<HTMLFormElement>(null);


  const isTourPackage = tripType === 'Tour package';
  const isLocal = tripType === 'Local cab package in Bangalore or Mysore';
  const showDestination = tripType !== '' && !isLocal && !isTourPackage;
  const destinationRequired =
    tripType === 'Vehicle hire for 2 to 10 days' || tripType === 'Another destination or trip';
  const destinationLabel =
    tripType === 'Bangalore airport pickup / drop'
      ? 'Drop or pickup location (optional)'
      : destinationRequired
        ? 'Destination'
        : 'Destination (optional)';

  const hasEntries = Boolean(
    tripType || travelDate || pickup.trim() || destination.trim() || packageName ||
      passengers.trim() || vehicle || details.trim(),
  );

  // The sticky WhatsApp bar must respect this form: once anything is filled,
  // it submits/validates the form instead of opening an empty draft.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('mh-contact-form-state', { detail: { hasEntries } }),
    );
  }, [hasEntries]);

  useEffect(() => {
    const onSubmitRequest = () => formRef.current?.requestSubmit();
    window.addEventListener('mh-contact-submit', onSubmitRequest);
    return () => {
      window.removeEventListener('mh-contact-submit', onSubmitRequest);
      window.dispatchEvent(
        new CustomEvent('mh-contact-form-state', { detail: { hasEntries: false } }),
      );
    };
  }, []);

  const clearError = (field: string) =>
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });

  const buildMessage = () => {
    const trip = isTourPackage && packageName ? `${tripType}: ${packageName}` : tripType;
    const formattedDate = travelDate
      ? new Date(`${travelDate}T00:00:00Z`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC',
        })
      : '';
    const lines = [
      `Hello ${BUSINESS},`,
      '',
      'I would like to enquire about a cab.',
      '',
      trip ? `Trip: ${trip}` : null,
      formattedDate ? `Travel date: ${formattedDate}` : null,
      pickup.trim() ? `Pickup location: ${pickup.trim()}` : null,
      !isTourPackage && showDestination && destination.trim()
        ? `Destination: ${destination.trim()}`
        : null,
      passengers.trim() ? `Passengers: ${Number(passengers)}` : null,
      vehicle ? `Preferred vehicle: ${vehicle}` : null,
      details.trim() ? `Additional details: ${details.trim()}` : null,
      '',
      'Please confirm availability and the total fare, including any additional charges.',
    ];
    return lines.filter((line) => line !== null).join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!tripType) nextErrors.tripType = 'Choose the type of trip.';
    if (!travelDate) {
      nextErrors.travelDate = 'Choose your travel date.';
    } else {
      const today = new Date();
      const todayLocal = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(
        today.getDate(),
      ).padStart(2, '0')}`;
      if (travelDate < todayLocal) nextErrors.travelDate = 'Choose a travel date that is today or later.';
    }
    if (!pickup.trim()) nextErrors.pickup = 'Enter your pickup location.';
    if (isTourPackage && !packageName) nextErrors.packageName = 'Choose a package.';
    if (destinationRequired && !destination.trim()) nextErrors.destination = 'Enter your destination.';
    const passengerCount = Number(passengers);
    if (!passengers.trim() || !Number.isInteger(passengerCount) || passengerCount < 1) {
      nextErrors.passengers = 'Enter how many passengers are travelling.';
    }

    setErrors(nextErrors);
    const firstErrorField = [
      'tripType',
      'travelDate',
      'pickup',
      'packageName',
      'destination',
      'passengers',
    ].find((field) => nextErrors[field]);
    if (firstErrorField) {
      setFallbackUrl('');
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    const url = wa(buildMessage());
    setFallbackUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const todayLocal = (() => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  })();
  const labelCls = 'mb-1.5 block text-[15px] font-semibold leading-5 text-ink';
  const errorText = (field: string) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm font-semibold leading-5 text-error">
        {errors[field]}
      </p>
    ) : null;
  const describedBy = (field: string) => (errors[field] ? `${field}-error` : undefined);

  return (
    <>
      <Breadcrumbs trail={[{ href: '/contact', label: 'Contact' }]} />
      <PageIntro
        title="Contact and payment"
        intro="Enquire about your trip, or pay by UPI and send your UTR — both on this page, both through WhatsApp."
      />
      <div className="mh-container pb-8">
        <ol className="mh-two-steps">
          <li>
            <a href="#enquire"><strong>1. Confirm your trip on WhatsApp</strong><span>Send the trip and date — we confirm availability and the total fare.</span></a>
          </li>
          <li>
            <a href="#payment"><strong>2. Pay by UPI, send UTR</strong><span>Scan the QR on this page, then send the payment details in one tap.</span></a>
          </li>
        </ol>
      </div>
      <section id="enquire" className="mh-container grid scroll-mt-28 items-start gap-10 pb-14 lg:grid-cols-5 lg:pb-16">
        <form
          ref={formRef}
          className="rounded-lg border border-line bg-white p-5 sm:p-6 lg:col-span-3"
          onSubmit={handleSubmit}
          noValidate
        >
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mb-5 border-l-[3px] border-error bg-paper px-4 py-3 text-sm font-semibold leading-5 text-ink">
              Please fill in the marked fields, then continue to WhatsApp.
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="tripType" className={labelCls}>
                Trip type
              </label>
              <select
                id="tripType"
                value={tripType}
                aria-required="true"
                onChange={(e) => {
                  setTripType(e.target.value as TripType | '');
                  clearError('tripType');
                  clearError('destination');
                  clearError('packageName');
                }}
                aria-invalid={Boolean(errors.tripType)}
                aria-describedby={describedBy('tripType')}
                className="mh-input"
              >
                <option value="">Choose your trip type</option>
                {tripTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errorText('tripType')}
            </div>

            <div>
              <label htmlFor="travelDate" className={labelCls}>
                Travel date
              </label>
              <input
                id="travelDate"
                type="date"
                min={todayLocal}
                value={travelDate}
                aria-required="true"
                onChange={(e) => {
                  setTravelDate(e.target.value);
                  clearError('travelDate');
                }}
                aria-invalid={Boolean(errors.travelDate)}
                aria-describedby={describedBy('travelDate')}
                className="mh-input"
              />
              {errorText('travelDate')}
            </div>

            <div>
              <label htmlFor="passengers" className={labelCls}>
                Passengers
              </label>
              <input
                id="passengers"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="How many people"
                value={passengers}
                aria-required="true"
                onChange={(e) => {
                  setPassengers(e.target.value);
                  clearError('passengers');
                }}
                aria-invalid={Boolean(errors.passengers)}
                aria-describedby={describedBy('passengers')}
                className="mh-input"
              />
              {errorText('passengers')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="pickup" className={labelCls}>
                Pickup location
              </label>
              <input
                id="pickup"
                type="text"
                autoComplete="off"
                placeholder={
                  tripType === 'Bangalore airport pickup / drop'
                    ? 'Airport terminal, area or hotel'
                    : 'Area, hotel or landmark'
                }
                value={pickup}
                aria-required="true"
                onChange={(e) => {
                  setPickup(e.target.value);
                  clearError('pickup');
                }}
                aria-invalid={Boolean(errors.pickup)}
                aria-describedby={describedBy('pickup')}
                className="mh-input"
              />
              {errorText('pickup')}
            </div>

            {isTourPackage && (
              <div className="sm:col-span-2">
                <label htmlFor="packageName" className={labelCls}>
                  Package
                </label>
                <select
                  id="packageName"
                  value={packageName}
                  aria-required="true"
                  onChange={(e) => {
                    setPackageName(e.target.value);
                    clearError('packageName');
                  }}
                  aria-invalid={Boolean(errors.packageName)}
                  aria-describedby={describedBy('packageName')}
                  className="mh-input"
                >
                  <option value="">Choose a package</option>
                  {packages.map((pkg) => (
                    <option key={pkg.slug} value={pkg.heading}>
                      {pkg.heading} ({pkg.duration})
                    </option>
                  ))}
                </select>
                {errorText('packageName')}
              </div>
            )}

            {showDestination && (
              <div className="sm:col-span-2">
                <label htmlFor="destination" className={labelCls}>
                  {destinationLabel}
                </label>
                <input
                  id="destination"
                  type="text"
                  autoComplete="off"
                  placeholder={
                    tripType === 'Bangalore airport pickup / drop'
                      ? 'Where the cab should go'
                      : 'Place or places you want to visit'
                  }
                  value={destination}
                  aria-required={destinationRequired || undefined}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    clearError('destination');
                  }}
                  aria-invalid={Boolean(errors.destination)}
                  aria-describedby={describedBy('destination')}
                  className="mh-input"
                />
                {errorText('destination')}
              </div>
            )}

            <details className="sm:col-span-2 rounded-lg border border-line bg-paper px-4 py-3">
              <summary className="cursor-pointer text-[15px] font-semibold leading-6 text-ink">Vehicle preference or extra details (optional)</summary>
              <div className="mt-4 grid gap-5">
            <div>
              <label htmlFor="vehicle" className={labelCls}>
                Preferred vehicle (optional)
              </label>
              <select
                id="vehicle"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className="mh-input"
              >
                <option value="">No preference</option>
                {VEHICLES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="details" className={labelCls}>
                Additional details (optional)
              </label>
              <textarea
                id="details"
                rows={4}
                placeholder="Flight time, places you want to cover, luggage, or anything else we should know"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="mh-input"
              />
            </div>
              </div>
            </details>
          </div>

          <button type="submit" className="mh-btn mh-btn-wa mt-6 w-full">
            Confirm trip on WhatsApp
          </button>
          <p className="mh-support mt-3">
            You can review your message before sending it on WhatsApp. Nothing is sent from this
            page until you press send in WhatsApp.
          </p>
          {fallbackUrl && (
            <p className="mh-support mt-3">
              If WhatsApp did not open,{' '}
              <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="mh-link">
                open WhatsApp with your message
              </a>
              .
            </p>
          )}
        </form>

        <div className="lg:col-span-2">
          <div className="hidden rounded-lg border border-line bg-white p-6 lg:block">
            <h2 className="mh-card-title">Call or message directly</h2>
            <p className="mh-support mt-2">
              Call {PHONE_DISPLAY} and say the trip and date, or send the same details on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <CallButton />
              <WaButton
                message={`Hello ${BUSINESS}, I would like to enquire about a cab.`}
                label="Enquire on WhatsApp"
              />
              <ArrowLink href="/contact#payment">Pay by UPI</ArrowLink>
            </div>
          </div>
          <Note className="lg:mt-6">
            Toll and parking are separate where the package says so. On multi-day vehicle hire,
            driver bata is separate from the vehicle price. The total fare is confirmed in your
            WhatsApp conversation before the trip.
          </Note>
        </div>
      </section>
      <PaymentSection />
    </>
  );
}

/* ---------------- Payment (UPI QR + UTR on WhatsApp) ---------------- */

function PaymentSection() {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [trip, setTrip] = useState('');
  const [utr, setUtr] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const labelCls = 'mh-label mb-1.5 block text-[15px] font-semibold leading-5 text-ink';
  const errorText = (field: string) =>
    errors[field] ? (
      <p id={`pay-${field}-error`} role="alert" className="mt-1.5 text-[14px] font-semibold text-[#b3261e]">
        {errors[field]}
      </p>
    ) : null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    const amt = Number(amount);
    if (!amount || !Number.isFinite(amt) || amt <= 0) next.amount = 'Enter the amount you paid, in rupees.';
    if (!name.trim()) next.name = 'Enter your name.';
    if (!trip.trim()) next.trip = 'Enter the trip or package this payment is for.';
    if (!/^[A-Za-z0-9]{12}$/.test(utr.trim()))
      next.utr = 'Enter the 12-character UTR / reference number from your payment app.';
    setErrors(next);
    if (Object.keys(next).length) return;
    const message = [
      `Hello ${BUSINESS}, I have made a payment.`,
      `Amount: ₹${amt.toLocaleString('en-IN')}`,
      `Name: ${name.trim()}`,
      `Trip: ${trip.trim()}`,
      `UTR: ${utr.trim().toUpperCase()}`,
    ].join('\n');
    window.open(wa(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="payment" className="mh-container scroll-mt-28 pb-14 lg:pb-16">
      <div className="rounded-[24px] border border-line bg-white p-6 shadow-[0_10px_30px_rgb(32_27_23/0.08)] sm:p-8">
        <p className="mh-kicker">Payment</p>
        <AnimatedHeading text="Pay by UPI" className="mh-h2 mt-2" />
        <p className="mh-support mt-3 max-w-[62ch]">
          Scan the QR code with PhonePe or any UPI app, pay the amount agreed on WhatsApp, then
          send us the payment details below.
        </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <ol className="mh-two-steps mh-two-steps--stack">
            <li><div><strong>1. Scan &amp; pay</strong><span>Check the payee shows <strong>SUNIL M K</strong>, then pay the amount agreed on WhatsApp.</span></div></li>
            <li><div><strong>2. Send UTR on WhatsApp</strong><span>Fill the form with the 12-character UTR from your payment app — one tap sends it.</span></div></li>
          </ol>
          <figure className="mt-6 max-w-[360px] rounded-[20px] border border-line bg-white p-4 shadow-[0_10px_30px_rgb(32_27_23/0.10)]">
            <img
              src="/images/upi-qr.png"
              alt="PhonePe UPI QR code to pay SUNIL M K"
              width={648}
              height={1026}
              className="h-auto w-full"
            />
            <figcaption className="mt-3 text-center text-[15px] font-semibold">
              Scan &amp; pay — SUNIL M K
            </figcaption>
          </figure>
          <p className="mt-4">
            <a href="/images/upi-qr.png" download="mysuru-holidays-upi-qr.png" className="mh-arrow-link">
              Download / save QR code
            </a>
          </p>
        </div>
        <form onSubmit={submit} noValidate aria-label="Send payment details">
          <AnimatedHeading text="Send payment details" className="mh-h2" />
          <div className="mt-6 grid gap-5">
            <div>
              <label htmlFor="pay-amount" className={labelCls}>Amount paid (₹)</label>
              <input id="pay-amount" type="number" min="1" step="1" inputMode="numeric"
                placeholder="e.g. 1500" value={amount} onChange={(e) => setAmount(e.target.value)}
                aria-invalid={Boolean(errors.amount)} aria-describedby={errors.amount ? 'pay-amount-error' : undefined}
                className="mh-input" />
              {errorText('amount')}
            </div>
            <div>
              <label htmlFor="pay-name" className={labelCls}>Your name</label>
              <input id="pay-name" type="text" autoComplete="name" placeholder="Your full name"
                value={name} onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'pay-name-error' : undefined}
                className="mh-input" />
              {errorText('name')}
            </div>
            <div>
              <label htmlFor="pay-trip" className={labelCls}>Trip / package</label>
              <input id="pay-trip" type="text" placeholder="e.g. Bangalore airport cab, 20 Dec"
                value={trip} onChange={(e) => setTrip(e.target.value)}
                aria-invalid={Boolean(errors.trip)} aria-describedby={errors.trip ? 'pay-trip-error' : undefined}
                className="mh-input" />
              {errorText('trip')}
            </div>
            <div>
              <label htmlFor="pay-utr" className={labelCls}>UTR / reference number</label>
              <input id="pay-utr" type="text" autoComplete="off" maxLength={12}
                placeholder="12-character UTR from your payment app"
                value={utr} onChange={(e) => setUtr(e.target.value.replace(/[^A-Za-z0-9]/g, ''))}
                aria-invalid={Boolean(errors.utr)} aria-describedby={errors.utr ? 'pay-utr-error' : undefined}
                className="mh-input" />
              {errorText('utr')}
            </div>
          </div>
          <button type="submit" className="mh-btn mh-btn-wa mt-6 w-full">
            Send UTR on WhatsApp
          </button>
          <p className="mh-support mt-3">
            This opens WhatsApp to {PHONE_DISPLAY} with your payment details filled in. Nothing is
            sent until you press send in WhatsApp.
          </p>
        </form>
      </div>
      </div>
    </section>
  );
}

export function PaymentPage() {
  useEffect(() => {
    window.location.replace('/contact#payment');
  }, []);
  return (
    <section className="mh-container pb-14">
      <p className="mh-support">
        Payment has moved to our contact page.{' '}
        <a href="/contact#payment" className="mh-link">Go to Pay by UPI</a>
      </p>
    </section>
  );
}
