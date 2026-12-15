import { useState, type FormEvent } from 'react';
import {
  BUSINESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  VEHICLES,
  airportPrices,
  destinations,
  enquireOnlyDomestic,
  enquireOnlyInternational,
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
import { Breadcrumbs, CallButton, Note, Section, WaButton } from './components';

const enquire = (trip: string) =>
  `Hello ${BUSINESS}, I would like to enquire about ${trip}. Please confirm availability and the total fare, including any additional charges.`;

/* ---------------- Shared pieces ---------------- */

function PhotoFigure({
  photo,
  className = '',
  aspect = 'aspect-[4/3]',
  width = 1280,
  height = 960,
  eager = false,
}: {
  photo: Photo;
  className?: string;
  aspect?: string;
  width?: number;
  height?: number;
  eager?: boolean;
}) {
  return (
    <figure className={className}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={width}
        height={height}
        className={`${aspect} w-full rounded-lg object-cover`}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
      />
      <figcaption className="mt-2 text-xs leading-relaxed text-palace">
        {photo.caption}. Photo: Wikimedia Commons,{' '}
        <a href="/photo-credits" className="font-semibold text-brand-dark underline">
          see photo credits
        </a>
        .
      </figcaption>
    </figure>
  );
}

function PageIntro({
  title,
  intro,
  detail,
}: {
  title: string;
  intro: string;
  detail?: string;
}) {
  return (
    <section className="mh-container pb-8 pt-6">
      <h1 className="mh-h1 max-w-3xl">{title}</h1>
      <p className="mh-lead mt-4 max-w-2xl">{intro}</p>
      {detail && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/75">{detail}</p>}
    </section>
  );
}

function CtaRow({
  message,
  waLabel = 'Enquire on WhatsApp',
  className = '',
}: {
  message: string;
  waLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <WaButton message={message} label={waLabel} />
      <CallButton />
    </div>
  );
}

/**
 * Fare table that never scrolls sideways on a phone: a real table on
 * larger screens, stacked label/value rows on small screens.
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
  const cell = (value: string | number) => (typeof value === 'number' ? inr(value) : value);
  return (
    <>
      <div className="hidden overflow-hidden rounded-lg border border-line bg-white sm:block">
        <table className="w-full text-left text-sm sm:text-base">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b-2 border-ink bg-paper">
              {head.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`px-4 py-3 font-display text-base font-semibold sm:px-5 ${i > 0 ? 'text-right' : ''}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 ? 'bg-paper/60' : 'bg-white'}>
                {row.map((value, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="border-t border-line px-4 py-3 font-semibold sm:px-5">
                      {cell(value)}
                    </th>
                  ) : (
                    <td
                      key={j}
                      className={`border-t border-line px-4 py-3 text-right tabular-nums sm:px-5 ${
                        typeof value === 'number' ? 'font-bold text-brand-dark' : 'text-ink/80'
                      }`}
                    >
                      {cell(value)}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-white sm:hidden">
        {rows.map((row, i) => (
          <div key={i} className={`px-4 py-3 ${i > 0 ? 'border-t border-line' : ''} ${i % 2 ? 'bg-paper/60' : ''}`}>
            <p className="font-display text-base font-semibold">{cell(row[0])}</p>
            <dl className="mt-1.5 space-y-1">
              {row.slice(1).map((value, j) => (
                <div key={j} className="flex items-baseline justify-between gap-4 text-sm">
                  <dt className="text-ink/70">{head[j + 1]}</dt>
                  <dd
                    className={`text-right tabular-nums ${
                      typeof value === 'number' ? 'font-bold text-brand-dark' : 'text-ink/80'
                    }`}
                  >
                    {cell(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

function PlacesList({ places, columns = false }: { places: string[]; columns?: boolean }) {
  return (
    <ol className={columns ? 'grid gap-x-10 gap-y-2 sm:grid-cols-2' : 'space-y-2'}>
      {places.map((place, i) => (
        <li key={place} className="flex gap-3 border-b border-line/70 pb-2 text-[15px] leading-relaxed">
          <span className="font-display font-semibold tabular-nums text-brand-dark">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>{place}</span>
        </li>
      ))}
    </ol>
  );
}

/** Local slab comparison: table on desktop, compact vehicle cards on mobile. */
function LocalSlabComparison() {
  const slabs = ['4 hours / 40 km', '6 hours / 60 km', '8 hours / 80 km'];
  const priceFor = (vehicle: string, slab: string) =>
    localSlabs.find((v) => v.vehicle === vehicle)?.rows.find((r) => r.slab === slab)?.price;

  return (
    <>
      <div className="hidden overflow-hidden rounded-lg border border-line bg-white md:block">
        <table className="w-full text-left text-base">
          <caption className="sr-only">Local cab package fares by vehicle and slab</caption>
          <thead>
            <tr className="border-b-2 border-ink bg-paper">
              <th scope="col" className="px-5 py-3 font-display text-base font-semibold">
                Package
              </th>
              {localSlabs.map((v) => (
                <th key={v.vehicle} scope="col" className="px-5 py-3 text-right font-display text-base font-semibold">
                  {v.vehicle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slabs.map((slab, i) => (
              <tr key={slab} className={i % 2 ? 'bg-paper/60' : 'bg-white'}>
                <th scope="row" className="border-t border-line px-5 py-3 font-semibold">
                  {slab}
                </th>
                {localSlabs.map((v) => {
                  const price = priceFor(v.vehicle, slab);
                  return (
                    <td
                      key={v.vehicle}
                      className={`border-t border-line px-5 py-3 text-right tabular-nums ${
                        price ? 'font-bold text-brand-dark' : 'text-sm text-ink/70'
                      }`}
                    >
                      {price ? inr(price) : 'Ask on WhatsApp'}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="bg-paper/60">
              <th scope="row" className="border-t border-line px-5 py-3 font-semibold">
                Extra km / extra hour
              </th>
              {localSlabs.map((v) => (
                <td key={v.vehicle} className="border-t border-line px-5 py-3 text-right text-sm text-ink/80">
                  {v.extra.replace('Extra km ', '').replace(', extra hour ', ' / ')}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:hidden">
        {localSlabs.map((v) => (
          <article key={v.vehicle} className="rounded-lg border border-line bg-white p-4">
            <h3 className="font-display text-lg font-semibold">{v.vehicle}</h3>
            <dl className="mt-3 space-y-2">
              {slabs.map((slab) => {
                const price = priceFor(v.vehicle, slab);
                return (
                  <div key={slab} className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2 text-sm">
                    <dt className="text-ink/80">{slab}</dt>
                    <dd className={`tabular-nums ${price ? 'font-bold text-brand-dark' : 'text-ink/70'}`}>
                      {price ? inr(price) : 'Ask on WhatsApp'}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-3 text-sm text-ink/75">{v.extra}.</p>
          </article>
        ))}
      </div>
    </>
  );
}

/* Package display copy. Prices, places and photos stay in data.ts;
   headings and summaries here replace wording that data.ts still carries. */
const packageMeta: Record<
  string,
  { heading: string; start: string; summary: string; charges: string }
> = {
  'one-day-mysore': {
    heading: 'One-day Mysore trip from Bangalore',
    start: 'Bangalore',
    summary:
      'Srirangapatna on the way in, then Mysore Palace, Chamundi Hills, the zoo and KRS Dam before the drive back to Bangalore.',
    charges: 'Quoted as all include. Confirm on WhatsApp what the price covers for your date.',
  },
  coorg: {
    heading: 'Coorg cab packages from Bangalore',
    start: 'Bangalore or Mysore',
    summary: 'Choose a two-day or three-day trip to Coorg. You arrange your stay separately. The quoted fare covers the vehicle and driver.',
    charges: 'Toll and parking are separate from the fare.',
  },
  chikmagalur: {
    heading: 'Chikmagalur cab packages from Bangalore',
    start: 'Bangalore',
    summary:
      'Shravanabelagola and Belavadi on day 1, the Mullayanagiri and Baba Budangiri side on day 2, and a choice of two routes on day 3.',
    charges: 'Vehicle prices are the same as Coorg. Toll and parking are separate.',
  },
  goa: {
    heading: 'Goa cab packages from Bangalore',
    start: 'Bangalore',
    summary:
      'Tell us which part of Goa you are staying in and the places you want covered. The route for each day is fixed on WhatsApp before you travel.',
    charges: 'Toll and parking are separate from the fare.',
  },
  'nandi-hills-isha': {
    heading: 'One-day Nandi Hills and Isha Foundation trip from Bangalore',
    start: 'Bangalore',
    summary: 'Start early for Nandi Hills, then cover the temples and the museum on the way back.',
    charges: 'Price on enquiry. Confirm the total fare, including any additional charges, on WhatsApp.',
  },
  'mysore-waterfalls': {
    heading: 'Mysore one-day trip: Gaganachukki, Barachukki and Talakadu',
    start: 'Mysore side',
    summary:
      'The Shivanasamudra falls and the temple towns along the Kaveri, instead of the palace and zoo circuit.',
    charges: 'Price on enquiry. Confirm the total fare, including any additional charges, on WhatsApp.',
  },
};

const metaFor = (pkg: PackageInfo) =>
  packageMeta[pkg.slug] ?? {
    heading: pkg.name,
    start: 'Bangalore',
    summary: pkg.note,
    charges: pkg.priceNote,
  };

function PackageCard({ pkg }: { pkg: PackageInfo }) {
  const meta = metaFor(pkg);
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-paper">
      <a href={`/packages/${pkg.slug}`} aria-label={`View itinerary and fares for ${meta.heading}`}>
        <img
          src={pkg.photo.src}
          alt={pkg.photo.alt}
          width={960}
          height={600}
          className="aspect-[16/10] w-full object-cover"
          loading="lazy"
        />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-ink/70">
          {pkg.duration} · Starts: {meta.start}
        </p>
        <h3 className="mt-1.5 mh-card-title leading-snug">
          <a href={`/packages/${pkg.slug}`} className="hover:text-brand-dark">
            {meta.heading}
          </a>
        </h3>
        <p className="mt-3">
          {pkg.fromPrice ? (
            <>
              <span className="text-sm text-ink/70">From </span>
              <span className="mh-card-title tabular-nums text-brand-dark">
                {inr(pkg.fromPrice)}
              </span>
            </>
          ) : (
            <span className="mh-card-title text-brand-dark">Price on enquiry</span>
          )}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{meta.charges}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          <a
            href={`/packages/${pkg.slug}`}
            className="mh-btn mh-btn-call px-4 py-2.5"
          >
            View itinerary and fares
          </a>
          <WaButton
            message={enquire(`the ${meta.heading} (${pkg.duration})`)}
            label="Enquire on WhatsApp"
            className="px-4 py-2.5"
          />
        </div>
      </div>
    </article>
  );
}

/* ---------------- Home ---------------- */

export function HomePage() {
  const mysore = packages.find((p) => p.slug === 'one-day-mysore') ?? packages[0];
  const nandi = packages.find((p) => p.slug === 'nandi-hills-isha') ?? packages[4];
  const otherPackages = packages.filter(
    (p) => !['one-day-mysore', 'nandi-hills-isha'].includes(p.slug),
  );
  const airportFrom = airportPrices[0].price;
  const localFrom = localSlabs[0].rows[0].price;

  const fareSummary = [
    { label: 'Airport Sedan', price: airportFrom, href: '/airport-cabs' },
    { label: 'Local cab · 4 hrs / 40 km', price: localFrom, href: '/local-packages' },
    { label: 'One-day Mysore trip', price: mysore.fromPrice ?? 6000, href: '/packages/one-day-mysore' },
  ];

  return (
    <>
      {/* Price-first hero: headline, action and fares before the photo on mobile. */}
      <section className="border-b border-line">
        <div className="mh-container grid items-center gap-8 py-8 lg:grid-cols-2 lg:py-12">
          <div>
            <p className="mh-kicker">
              Bangalore &amp; Mysore cab services
            </p>
            <h1 className="mh-h1 mt-3">
              Bangalore airport cabs from {inr(airportFrom)}
            </h1>
            <p className="mh-lead mt-4 max-w-xl">
              Book an airport pickup or drop, hire a cab for local travel, or plan an outstation
              trip from Bangalore or Mysore.
            </p>
            <CtaRow
              className="mt-6"
              message={`Hello ${BUSINESS}, I would like to enquire about a Bangalore airport cab. My flight time, terminal and pickup or drop location are:`}
            />
            <dl className="mt-7 border-t border-line">
              {fareSummary.map((fare) => (
                <div key={fare.href} className="border-b border-line">
                  <a
                    href={fare.href}
                    className="flex items-baseline justify-between gap-4 py-3 hover:text-brand-dark"
                  >
                    <dt className="text-[15px] font-semibold">{fare.label}</dt>
                    <dd className="whitespace-nowrap text-[15px] tabular-nums">
                      <span className="text-ink/65">From </span>
                      <span className="mh-card-title text-brand-dark">
                        {inr(fare.price)}
                      </span>
                    </dd>
                  </a>
                </div>
              ))}
            </dl>
          </div>
          <PhotoFigure photo={photos.airport} eager />
        </div>
      </section>

      {/* 1. Airport cabs */}
      <Section title="Bangalore airport cab fares">
        <div className="grid items-start gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <FareTable
              caption="Bangalore airport cab fares by vehicle"
              head={['Vehicle', 'Airport pickup / drop']}
              rows={airportPrices.map((p) => [p.vehicle, p.price])}
            />
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              Prices are per vehicle. Confirm the total fare, including any additional charges,
              when you enquire.
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="leading-relaxed text-ink/80">
              Share your flight time, terminal and pickup or drop location on WhatsApp to check
              availability.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <WaButton
                message={`Hello ${BUSINESS}, I would like to enquire about a Bangalore airport cab. My flight time, terminal and pickup or drop location are:`}
                label="Enquire on WhatsApp"
              />
              <a href="/airport-cabs" className="mh-link inline-flex min-h-11 items-center">
                Airport cab details
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Local packages */}
      <div className="border-y border-line bg-white">
        <Section title="Local cab packages">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
            Choose a cab based on how many hours and kilometres you need for your trip. The same
            local packages are available in Bangalore and Mysore.
          </p>
          <LocalSlabComparison />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <WaButton message={enquire('a local cab package in Bangalore or Mysore')} label="Enquire on WhatsApp" />
            <a href="/local-packages" className="mh-link inline-flex min-h-11 items-center">
              Local package details
            </a>
          </div>
        </Section>
      </div>

      {/* 3. One-day Mysore */}
      <Section title="One-day Mysore trip from Bangalore">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <PhotoFigure photo={photos.mysorePalace} />
          <div>
            <p className="mb-5">
              <span className="text-sm text-ink/70">From </span>
              <span className="mh-h2 tabular-nums text-brand-dark">
                {inr(mysore.fromPrice ?? 6000)}
              </span>
              <span className="text-sm text-ink/70"> · 1 day, Bangalore to Bangalore</span>
            </p>
            {mysore.places && <PlacesList places={mysore.places} />}
            <dl className="mt-5 space-y-1.5 text-[15px]">
              {mysore.priceRows?.map((row) => (
                <div key={row.vehicle} className="flex items-baseline justify-between gap-4">
                  <dt className="text-ink/80">{row.vehicle}</dt>
                  <dd className="font-bold tabular-nums text-brand-dark">{inr(row.options[0].price)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{metaFor(mysore).charges}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <WaButton message={enquire('the one-day Mysore trip from Bangalore')} label="Enquire on WhatsApp" />
              <a href="/packages/one-day-mysore" className="mh-link inline-flex min-h-11 items-center">
                View itinerary and fares
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Vehicle hire costs */}
      <div className="border-y border-line bg-white">
        <Section title="Vehicle hire costs">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
            Hire a vehicle for 2 to 10 days and set your own route. The per-day rate and the total
            for the full hire are shown separately. Driver bata, toll and parking are separate
            from these prices.
          </p>
          <FareTable
            caption="Vehicle hire rates per day and totals for 2 and 10 days"
            head={['Vehicle', 'Per day', '2 days total', '10 days total']}
            rows={fleet.map((v, i) => [
              v.vehicle,
              v.hirePerDay,
              hireTable[0].prices[i],
              hireTable[hireTable.length - 1].prices[i],
            ])}
          />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <WaButton message={enquire('vehicle hire for a few days')} label="Enquire on WhatsApp" />
            <a href="/fleet" className="mh-link inline-flex min-h-11 items-center">
              All hire durations and vehicle rates
            </a>
          </div>
        </Section>
      </div>

      {/* 5. Bangalore one-day packages */}
      <Section title="Bangalore one-day packages">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mh-card-title">{metaFor(nandi).heading}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
              {metaFor(nandi).summary} Price on enquiry, based on your date and group size.
            </p>
            <div className="mt-5">{nandi.places && <PlacesList places={nandi.places} />}</div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <WaButton
                message={enquire('the one-day Nandi Hills and Isha Foundation trip from Bangalore')}
                label="Enquire on WhatsApp"
              />
              <a href="/packages/nandi-hills-isha" className="mh-link inline-flex min-h-11 items-center">
                View itinerary and fares
              </a>
            </div>
          </div>
          <PhotoFigure photo={photos.nandiHills} />
        </div>
      </Section>

      {/* 6. Other tour packages */}
      <div className="border-t border-line bg-white">
        <Section title="Other tour packages">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
          <p className="mt-8 max-w-2xl leading-relaxed text-ink/80">
            Pondicherry, Tirupati, Rameshwaram, Badami, Gokarna, Ooty and other destinations are
            priced on enquiry.{' '}
            <a href="/destinations" className="mh-link">
              See more destinations
            </a>
            .
          </p>
        </Section>
      </div>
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
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <div key={f.q} className="py-5">
          <h3 className="mh-card-title">{f.q}</h3>
          <p className="mt-2 leading-relaxed text-ink/80">{f.a}</p>
        </div>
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
      />
      <section className="mh-container pb-10">
        <h2 className="mh-h2">Vehicle fares</h2>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <FareTable
              caption="Bangalore airport pickup and drop fares by vehicle"
              head={['Vehicle', 'Airport pickup / drop']}
              rows={airportPrices.map((p) => [p.vehicle, p.price])}
            />
          </div>
          <div className="rounded-lg border border-line bg-white p-5 lg:col-span-2">
            <h3 className="mh-card-title">Charges and booking</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80">
              <li>Prices are per vehicle for the airport pickup or drop you book.</li>
              <li>
                Confirm the total fare, including any additional charges, on WhatsApp before you
                travel.
              </li>
              <li>Tempo Traveller airport fares are given on enquiry for group pickups.</li>
            </ul>
            <CtaRow
              className="mt-5"
              message={`Hello ${BUSINESS}, I would like to enquire about a Bangalore airport cab. My flight time, terminal and pickup or drop location are:`}
            />
          </div>
        </div>
        <PhotoFigure photo={photos.airport} className="mt-10" aspect="aspect-[16/9]" width={1280} height={720} />
      </section>
      <Section title="Airport cab questions">
        <div className="max-w-3xl">
          <FaqList items={airportFaqs} />
        </div>
      </Section>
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
        intro="Choose a cab based on how many hours and kilometres you need for your trip."
        detail="Use the cab for sightseeing, hospital and college visits, shopping, or a day of work across the city. You can start your trip from Bangalore or Mysore."
      />
      <section className="mh-container pb-10">
        <h2 className="mh-h2">Package fares</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/75">
          Prices are per vehicle for the listed trip duration. Extra kilometres and extra hours
          are charged at the rates shown with each vehicle.
        </p>
        <div className="mt-6">
          <LocalSlabComparison />
        </div>
        <Note>
          Innova Crysta is listed for the 8 hours / 80 km package. For other Innova Crysta
          packages and its extra km and extra hour charges, ask on WhatsApp.
        </Note>
        <CtaRow
          className="mt-6"
          message={enquire('a local cab package. My city, package duration and pickup location are:')}
        />
        <PhotoFigure
          photo={photos.vidhanaSoudha}
          className="mt-10"
          aspect="aspect-[16/9]"
          width={960}
          height={540}
        />
      </section>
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
    </>
  );
}

/* ---------------- Packages index + detail ---------------- */

export function PackagesPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/packages', label: 'Packages' }]} />
      <PageIntro
        title="Tour packages from Bangalore and Mysore"
        intro="Prices are per vehicle for the listed trip duration. Toll and parking are separate where the package says so."
        detail="You can start your trip from Bangalore or Mysore where the package mentions both cities. Other packages run Bangalore to Bangalore, and the waterfalls trip starts on the Mysore side."
      />
      <section className="mh-container pb-14">
        <h2 className="sr-only">All tour packages</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
        <Note>
          More places, including Pondicherry, Tirupati, Rameshwaram, Badami and Pattadakal,
          Gokarna and Murudeshwara, Ooty and Shimoga, are on the{' '}
          <a href="/destinations" className="mh-link">
            destinations page
          </a>{' '}
          and priced on enquiry.
        </Note>
      </section>
    </>
  );
}

function packageCover(pkg: PackageInfo): { included: string[]; separate: string[] } {
  switch (pkg.slug) {
    case 'one-day-mysore':
      return {
        included: [
          'Vehicle for the one-day Bangalore to Bangalore trip',
          'Quoted as all include, as stated by the operator',
        ],
        separate: ['Confirm on WhatsApp what the all-include price covers for your date'],
      };
    case 'coorg':
      return {
        included: ['Vehicle and driver for the two-day or three-day trip you choose'],
        separate: ['Toll and parking', 'Your stay, which you arrange separately'],
      };
    case 'chikmagalur':
      return {
        included: ['Vehicle for the trip duration you choose, at the same vehicle prices as Coorg'],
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
      return {
        included: ['Vehicle fare quoted on enquiry for your date and group size'],
        separate: ['Confirm the total fare, including any additional charges, on WhatsApp'],
      };
  }
}

function packageFaqs(pkg: PackageInfo): { q: string; a: string }[] {
  const meta = metaFor(pkg);
  return [
    {
      q: 'Where does this trip start?',
      a:
        pkg.slug === 'coorg'
          ? 'You can start your trip from Bangalore or Mysore. Mention your starting city and pickup location when you enquire.'
          : pkg.slug === 'mysore-waterfalls'
            ? 'This trip starts on the Mysore side. Mention your pickup location when you enquire.'
            : 'This trip runs Bangalore to Bangalore. Mention your pickup location in Bangalore when you enquire.',
    },
    {
      q: 'Are toll and parking included?',
      a: meta.charges,
    },
    {
      q: 'How do I book this package?',
      a: `Call or message ${PHONE_DISPLAY} on WhatsApp with your travel date, pickup location and group size. Availability, vehicle and the total fare are confirmed in that conversation.`,
    },
  ];
}

export function PackagePage({ pkg }: { pkg: PackageInfo }) {
  const meta = metaFor(pkg);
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
          { href: `/packages/${pkg.slug}`, label: meta.heading },
        ]}
      />
      <section className="mh-container pb-8 pt-6">
        <p className="text-sm font-semibold text-ink/70">
          {pkg.duration} · Starts: {meta.start}
        </p>
        <h1 className="mh-h1 mt-2 max-w-3xl">
          {meta.heading}
        </h1>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <p>
              {pkg.fromPrice ? (
                <>
                  <span className="text-sm text-ink/70">From </span>
                  <span className="font-display text-4xl font-semibold tabular-nums text-brand-dark">
                    {inr(pkg.fromPrice)}
                  </span>
                  <span className="text-sm text-ink/70"> per vehicle</span>
                </>
              ) : (
                <span className="mh-h2 text-brand-dark">Price on enquiry</span>
              )}
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/80">{meta.summary}</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/75">{meta.charges}</p>
            <CtaRow
              className="mt-6"
              message={enquire(`the ${meta.heading} (${pkg.duration})`)}
            />
          </div>
          <PhotoFigure photo={pkg.photo} aspect="aspect-[16/10]" width={1280} height={800} />
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <Section title="Vehicle fares">
          {pkg.priceRows ? (
            <>
              <FareTable
                caption={`Vehicle fares for ${meta.heading}`}
                head={['Vehicle', ...labels]}
                rows={pkg.priceRows.map((r) => [r.vehicle, ...r.options.map((o) => o.price)])}
              />
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                Prices are per vehicle for the listed trip duration. {meta.charges}
              </p>
            </>
          ) : (
            <Note>
              Price on enquiry. Message your travel date, pickup location and group size on
              WhatsApp for the vehicle fare and the total, including any additional charges.
            </Note>
          )}
        </Section>
      </div>

      {keyPlaces && (
        <Section title="Places covered">
          <PlacesList places={keyPlaces} columns />
        </Section>
      )}

      {isChikmagalur && pkg.places && (
        <div className="border-y border-line bg-white">
          <Section title="Day-wise itinerary">
            <ol className="space-y-4">
              {pkg.places.map((day) => {
                const [label, ...rest] = day.split(': ');
                return (
                  <li key={day} className="grid gap-1 border-b border-line/70 pb-4 sm:grid-cols-4 sm:gap-6">
                    <h3 className="font-display text-lg font-semibold">{label}</h3>
                    <p className="leading-relaxed text-ink/80 sm:col-span-3">{rest.join(': ')}</p>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
              Pick day 3 option A or option B when you enquire.
            </p>
          </Section>
        </div>
      )}

      <Section title="What the fare covers">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-5">
            <h3 className="mh-card-title">Included in the quoted fare</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80">
              {cover.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-white p-5">
            <h3 className="mh-card-title">Separate or to confirm</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80">
              {cover.separate.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <div className="border-y border-line bg-white">
        <Section title="Package questions">
          <div className="max-w-3xl">
            <FaqList items={packageFaqs(pkg)} />
          </div>
        </Section>
      </div>

      <Section title="Related packages">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages
            .filter((p) => p.slug !== pkg.slug)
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
  return (
    <>
      <Breadcrumbs trail={[{ href: '/destinations', label: 'Destinations' }]} />
      <PageIntro
        title="More destinations from Bangalore and Mysore"
        intro="Send your destination, travel dates and group size on WhatsApp for a cab fare."
        detail="Fares for these destinations depend on your dates, number of days and vehicle, so they are quoted on enquiry."
      />
      <section className="mh-container pb-12">
        <h2 className="sr-only">Destinations priced on enquiry</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <article key={d.name} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
              <img
                src={d.photo.src}
                alt={d.photo.alt}
                width={960}
                height={600}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mh-card-title leading-snug">{d.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{d.line}</p>
                <p className="mt-1 text-xs text-palace">
                  Photo: {d.photo.caption}, Wikimedia Commons.
                </p>
                <div className="mt-auto pt-4">
                  <WaButton
                    message={enquire(`a cab trip to ${d.name} from Bangalore or Mysore`)}
                    label="Get fare on WhatsApp"
                    className="w-full"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="mh-card-title">Andaman and Manali</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Ask about Andaman and Manali trips with your travel dates and group size.
            </p>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {enquireOnlyDomestic.map((name) => (
                <li key={name} className="flex items-center justify-between gap-4 py-3">
                  <span className="font-semibold">{name}</span>
                  <a
                    href={wa(enquire(`a trip to ${name}`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mh-link inline-flex min-h-11 items-center"
                  >
                    Get fare on WhatsApp
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="mh-card-title">Trips abroad</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Enquire about these destinations and we will tell you what can be arranged and at
              what price.
            </p>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {enquireOnlyInternational.map((name) => (
                <li key={name} className="border-b border-line/70">
                  <a
                    href={wa(enquire(`a trip to ${name}`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center font-semibold hover:text-brand-dark hover:underline"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p className="text-[15px] text-ink/80">Have a destination in mind that is not listed?</p>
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
      <section className="mh-container pb-10">
        <h2 className="mh-h2">Rates by vehicle</h2>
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
          {fleet.map((v) => (
            <article key={v.vehicle} className="border-t-2 border-ink pt-4">
              <h3 className="mh-card-title">{v.vehicle}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{vehicleUse[v.vehicle]}</p>
              <p className="mt-3 text-[15px] tabular-nums">
                Multi-day hire{' '}
                <span className="font-bold text-brand-dark">{inr(v.hirePerDay)} per day</span>
                <span className="text-ink/70">
                  {' '}
                  · 2 days total {inr(hireTable[0].prices[fleet.indexOf(v)])} · 10 days total{' '}
                  {inr(hireTable[hireTable.length - 1].prices[fleet.indexOf(v)])}
                </span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <Section title="Vehicle hire totals, 2 to 10 days">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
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
          <CtaRow className="mt-6" message={enquire('vehicle hire for a few days')} />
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
      <section className="mh-container pb-14">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-ink/85">
            <p>
              You can start your trip from Bangalore or Mysore. Package trips listed on this site
              mostly run Bangalore to Bangalore, including one-day Mysore, Coorg, Chikmagalur and
              Goa. Other destinations, such as Pondicherry, Tirupati, Rameshwaram, Badami and
              Gokarna, are priced on enquiry.
            </p>
            <p>
              Trips include group tours, honeymoon packages, solo trips and family trips. Vehicles
              are Sedan, Maruti Ertiga, Innova Crysta and Tempo Traveller. Tell us your group size
              and where you are going, and we will confirm which vehicle fits your trip.
            </p>
            <p>
              Fares are printed on the package and rate pages. Toll and parking are separate where
              stated, and driver bata is separate on multi-day hire. To enquire, call or message{' '}
              <a href={PHONE_TEL} className="mh-link">
                {PHONE_DISPLAY}
              </a>{' '}
              on WhatsApp with your trip, travel date and pickup location.
            </p>
            <CtaRow message={`Hello ${BUSINESS}, I would like to enquire about a trip.`} />
          </div>
          <PhotoFigure photo={photos.mysorePalace} />
        </div>
      </section>
    </>
  );
}

/* ---------------- FAQ ---------------- */

const siteFaqs = [
  {
    q: 'Are toll and parking included in the package price?',
    a: 'For Coorg, Chikmagalur, Goa and the 2 to 10 day vehicle hire, toll and parking are separate and paid over the vehicle price. The one-day Mysore trip is quoted as all include. Confirm on WhatsApp what it covers for your date before you book.',
  },
  {
    q: 'What is driver bata, and is it extra?',
    a: 'Driver bata is the driver allowance for food and stay on multi-day trips. On the 2 to 10 day vehicle hire it is charged separate from the vehicle price. Ask for the bata amount for your trip when you enquire, so the full cost is clear before you start.',
  },
  {
    q: 'Where do package trips start?',
    a: 'Most package trips run Bangalore to Bangalore. You can start your trip from Bangalore or Mysore for local packages and for the Coorg trip, and the Gaganachukki and Barachukki trip starts on the Mysore side. Mention your starting city in your message.',
  },
  {
    q: 'How do I book?',
    a: `Call or message ${PHONE_DISPLAY} on WhatsApp with the trip, your travel date, pickup location and how many people are travelling. The vehicle and total fare are confirmed in that conversation. There is no online payment step on this website.`,
  },
  {
    q: 'What does the Bangalore airport cab cost?',
    a: `Airport pickup and drop is ${inr(airportPrices[0].price)} by Sedan, ${inr(airportPrices[1].price)} by Maruti Ertiga and ${inr(airportPrices[2].price)} by Innova Crysta. Share your flight time, terminal and pickup or drop location on WhatsApp to check availability.`,
  },
  {
    q: 'What are the local package fares?',
    a: `Local packages are 4 hours / 40 km, 6 hours / 60 km and 8 hours / 80 km, starting from ${inr(localSlabs[0].rows[0].price)} for a Sedan. Extra kilometres and extra hours are charged at the rates shown on the local packages page.`,
  },
  {
    q: 'Which vehicle should a family or group take?',
    a: 'A Sedan suits a couple or a small family. Families who want more room often take the Maruti Ertiga. The Innova Crysta suits hill roads and long days, and groups travelling together take the Tempo Traveller. Tell us your group size and we will confirm which vehicle fits.',
  },
];

export function FaqPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/faq', label: 'FAQ' }]} />
      <PageIntro
        title="Questions about fares, toll, parking and driver bata"
        intro="Answers use the same fares printed on the package and rate pages. If your question is not covered here, ask on WhatsApp."
      />
      <section className="mh-container max-w-3xl pb-14">
        <h2 className="sr-only">Frequently asked questions</h2>
        <FaqList items={siteFaqs} />
        <CtaRow className="mt-8" message={`Hello ${BUSINESS}, I have a question about a trip.`} />
      </section>
    </>
  );
}

/* ---------------- Photo credits ---------------- */

export function PhotoCreditsPage() {
  const all = Object.values(photos);
  return (
    <>
      <Breadcrumbs trail={[{ href: '/photo-credits', label: 'Photo credits' }]} />
      <PageIntro
        title="Photo credits"
        intro="Destination photos on this site are freely licensed images from Wikimedia Commons. Each photo links to its Commons file page, where the photographer and licence are recorded. The Mysuru Holidays logo belongs to the business."
      />
      <section className="mh-container max-w-3xl pb-14">
        <h2 className="sr-only">Photos used on this site</h2>
        <ul className="divide-y divide-line border-y border-line">
          {all.map((p) => (
            <li key={p.src} className="flex items-center gap-4 py-3">
              <img
                src={p.src}
                alt={p.alt}
                width={128}
                height={96}
                className="h-12 w-16 shrink-0 rounded object-cover"
                loading="lazy"
              />
              <div className="text-sm">
                <span className="font-semibold">{p.caption}</span>
                <br />
                <a
                  href={p.filePage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-brand-dark underline"
                >
                  {p.filePage}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* ---------------- 404 ---------------- */

export function NotFoundPage() {
  return (
    <section className="mh-container max-w-3xl py-20 text-center">
      <img src="/logo.svg" alt="Mysuru Holidays logo" className="mx-auto h-16 w-auto" width={992} height={431} />
      <h1 className="mh-h1 mt-8">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink/80">
        The page you asked for does not exist. Airport cabs, local packages and tour packages are
        linked from the home page, or call us and say where you want to go.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="/"
          className="mh-btn mh-btn-brand"
        >
          Go to home page
        </a>
        <CallButton />
        <WaButton message={`Hello ${BUSINESS}, I would like to enquire about a trip.`} label="Enquire on WhatsApp" />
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
      // For a tour package the package name is already in the Trip line.
      !isTourPackage && showDestination && destination.trim()
        ? `Destination: ${destination.trim()}`
        : null,
      passengers.trim() ? `Passengers: ${passengers.trim()}` : null,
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

  const inputCls = (field: string) =>
    `mh-input outline-none focus:ring-2 focus:ring-brand/40 ${errors[field] ? 'border-red-700' : ''}`;
  const labelCls = 'mb-1.5 block text-sm font-bold';
  const errorText = (field: string) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
        {errors[field]}
      </p>
    ) : null;
  const describedBy = (field: string) => (errors[field] ? `${field}-error` : undefined);

  return (
    <>
      <Breadcrumbs trail={[{ href: '/contact', label: 'Contact' }]} />
      <PageIntro
        title="Enquire about your trip"
        intro="Fill in your trip details below. WhatsApp will open with your message ready to review and send."
        detail={`You can also call or message ${PHONE_DISPLAY} directly.`}
      />
      <section className="mh-container grid items-start gap-10 pb-16 lg:grid-cols-5">
        <form
          className="rounded-lg border border-line bg-white p-6 lg:col-span-3"
          onSubmit={handleSubmit}
          noValidate
        >
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mb-5 border-l-4 border-red-700 bg-paper px-4 py-3 text-sm font-semibold">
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
                onChange={(e) => {
                  setTripType(e.target.value as TripType | '');
                  clearError('tripType');
                  clearError('destination');
                  clearError('packageName');
                }}
                aria-invalid={Boolean(errors.tripType)}
                aria-describedby={describedBy('tripType')}
                className={inputCls('tripType')}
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
                value={travelDate}
                onChange={(e) => {
                  setTravelDate(e.target.value);
                  clearError('travelDate');
                }}
                aria-invalid={Boolean(errors.travelDate)}
                aria-describedby={describedBy('travelDate')}
                className={inputCls('travelDate')}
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
                onChange={(e) => {
                  setPassengers(e.target.value);
                  clearError('passengers');
                }}
                aria-invalid={Boolean(errors.passengers)}
                aria-describedby={describedBy('passengers')}
                className={inputCls('passengers')}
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
                onChange={(e) => {
                  setPickup(e.target.value);
                  clearError('pickup');
                }}
                aria-invalid={Boolean(errors.pickup)}
                aria-describedby={describedBy('pickup')}
                className={inputCls('pickup')}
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
                  onChange={(e) => {
                    setPackageName(e.target.value);
                    clearError('packageName');
                  }}
                  aria-invalid={Boolean(errors.packageName)}
                  aria-describedby={describedBy('packageName')}
                  className={inputCls('packageName')}
                >
                  <option value="">Choose a package</option>
                  {packages.map((pkg) => (
                    <option key={pkg.slug} value={metaFor(pkg).heading}>
                      {metaFor(pkg).heading} ({pkg.duration})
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
                  onChange={(e) => {
                    setDestination(e.target.value);
                    clearError('destination');
                  }}
                  aria-invalid={Boolean(errors.destination)}
                  aria-describedby={describedBy('destination')}
                  className={inputCls('destination')}
                />
                {errorText('destination')}
              </div>
            )}

            <div className="sm:col-span-2">
              <label htmlFor="vehicle" className={labelCls}>
                Preferred vehicle (optional)
              </label>
              <select
                id="vehicle"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className={inputCls('vehicle')}
              >
                <option value="">No preference</option>
                {VEHICLES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="details" className={labelCls}>
                Additional details (optional)
              </label>
              <textarea
                id="details"
                rows={4}
                placeholder="Flight time, places you want to cover, luggage, or anything else we should know"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className={inputCls('details')}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mh-btn mh-btn-wa mt-6 w-full text-base outline-none focus:ring-2 focus:ring-brand-dark focus:ring-offset-2"
          >
            Continue to WhatsApp
          </button>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">
            You can review your message before sending it on WhatsApp. Nothing is sent from this
            page until you press send in WhatsApp.
          </p>
          {fallbackUrl && (
            <p className="mt-3 text-sm leading-relaxed text-ink/75">
              If WhatsApp did not open,{' '}
              <a
                href={fallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mh-link"
              >
                open WhatsApp with your message
              </a>
              .
            </p>
          )}
        </form>

        <div className="lg:col-span-2">
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="mh-card-title">Call or message directly</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Call {PHONE_DISPLAY} and say the trip and date, or send the same details on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <CallButton />
              <WaButton
                message={`Hello ${BUSINESS}, I would like to enquire about a cab.`}
                label="Enquire on WhatsApp"
              />
            </div>
          </div>
          <Note>
            Toll and parking are separate where the package says so. On multi-day vehicle hire,
            driver bata is separate from the vehicle price. The total fare is confirmed in your
            WhatsApp conversation before the trip.
          </Note>
        </div>
      </section>
    </>
  );
}
