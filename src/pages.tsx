import { useState } from 'react';
import {
  BUSINESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  VEHICLES,
  airportPrices,
  destinations,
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
} from './data';
import {
  Breadcrumbs,
  CallButton,
  CtaPair,
  EnquiryBand,
  Note,
  PageHero,
  PriceTable,
  Section,
  WaButton,
} from './components';

const enquire = (trip: string) =>
  `Hello ${BUSINESS}, I want to enquire about ${trip}. Please share the price and vehicle options.`;

/* ---------------- Home ---------------- */

export function HomePage() {
  const mysore = packages[0];
  const nandi = packages[4];
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-dark">
              Cabs from Bangalore and Mysore
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] sm:text-6xl">
              Bangalore airport pickup and drop, from {inr(1500)}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
              {BUSINESS} runs airport cabs, Bangalore and Mysore local packages, and
              Bangalore-to-Bangalore tour packages. Group tours, honeymoon packages, solo trips
              and family trips. Prices are printed on this page; booking is one call or one
              WhatsApp message.
            </p>
            <CtaPair
              className="mt-7"
              message={`Hello ${BUSINESS}, I need a Bangalore airport pickup/drop. My flight time and pickup point are:`}
            />
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-palace">Airport Sedan</dt>
                <dd className="font-display text-2xl font-semibold text-brand-dark">{inr(1500)}</dd>
              </div>
              <div>
                <dt className="text-palace">Local 4 hrs / 40 km</dt>
                <dd className="font-display text-2xl font-semibold text-brand-dark">{inr(1300)}</dd>
              </div>
              <div>
                <dt className="text-palace">One-day Mysore</dt>
                <dd className="font-display text-2xl font-semibold text-brand-dark">{inr(6000)}</dd>
              </div>
            </dl>
          </div>
          <figure>
            <img
              src={photos.mysorePalace.src}
              alt={photos.mysorePalace.alt}
              className="aspect-[4/3] w-full rounded-lg object-cover"
              loading="eager"
            />
            <figcaption className="mt-2 text-xs text-palace">
              Mysore Palace, on the one-day Mysore trip from Bangalore. Photo: Wikimedia Commons.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 1. Airport */}
      <Section kicker="First, the airport run" title="Bangalore airport to city, city to airport">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <PriceTable
              head={['Vehicle', 'Airport pickup / drop']}
              rows={airportPrices.map((p) => [p.vehicle, p.price])}
            />
            <Note>
              Share your flight time and whether it is a pickup or a drop, and the cab is arranged
              for that time. <a href="/airport-cabs" className="font-bold text-brand-dark underline">Airport cab details</a>
            </Note>
          </div>
          <figure className="lg:col-span-2">
            <img src={photos.airport.src} alt={photos.airport.alt} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" />
            <figcaption className="mt-2 text-xs text-palace">{photos.airport.caption}. Photo: Wikimedia Commons.</figcaption>
          </figure>
        </div>
        <CtaPair
          className="mt-6"
          message={`Hello ${BUSINESS}, I need a Bangalore airport pickup/drop. My flight time and pickup point are:`}
        />
      </Section>

      {/* 2. Bangalore local */}
      <div className="border-y border-line bg-white">
        <Section kicker="Around the city" title="Bangalore local package, by the hour">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
            Keep a car and driver for 4, 6 or 8 hours in Bangalore. The same local package is
            available in Mysore. Extra kilometres and extra hours are charged at the rates printed
            with each vehicle.
          </p>
          <PriceTable
            head={['Vehicle', '4 hrs / 40 km', '6 hrs / 60 km', '8 hrs / 80 km', 'Extra']}
            rows={[
              ['Sedan', 1300, 1900, 2300, '₹20/km, ₹200/hour'],
              ['Maruti Ertiga', 1900, 2300, 3000, '₹20/km, ₹250/hour'],
              ['Innova Crysta', 'Ask', 'Ask', 4000, 'Ask on WhatsApp'],
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <WaButton message={enquire('a Bangalore local package')} />
            <a href="/local-packages" className="font-bold text-brand-dark underline">
              Local package details for Bangalore and Mysore
            </a>
          </div>
        </Section>
      </div>

      {/* 3. One-day Mysore */}
      <Section kicker="The day trip most people ask for" title="One-day Mysore trip from Bangalore">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <figure>
            <img src={photos.chamundi.src} alt={photos.chamundi.alt} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" />
            <figcaption className="mt-2 text-xs text-palace">{photos.chamundi.caption}. Photo: Wikimedia Commons.</figcaption>
          </figure>
          <div>
            <ol className="space-y-2">
              {mysore.places!.map((place, i) => (
                <li key={place} className="flex gap-3 border-b border-line/70 pb-2 text-[15px]">
                  <span className="font-display font-semibold text-brand-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span>{place}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/80">
              Sedan {inr(6000)}, Maruti Ertiga {inr(9500)}, Innova Crysta {inr(12000)}, Tempo
              Traveller {inr(15000)}. Quoted as all include; confirm on WhatsApp what the price
              covers for your date.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <WaButton message={enquire('the one-day Mysore trip from Bangalore')} />
              <a href="/packages/one-day-mysore" className="font-bold text-brand-dark underline">
                Full one-day Mysore details
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* 4. Vehicle costs */}
      <div className="border-y border-line bg-white">
        <Section kicker="Vehicle costs" title="Hire a vehicle for 2 to 10 days">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
            For a trip that is not a fixed package, hire the vehicle by the day and set your own
            route. Driver bata, toll and parking are separate from these prices.
          </p>
          <PriceTable
            head={['Days', ...VEHICLES]}
            rows={hireTable.map((r) => [`${r.days} days`, ...r.prices])}
          />
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <WaButton message={enquire('vehicle hire for a few days')} />
            <a href="/fleet" className="font-bold text-brand-dark underline">
              Which vehicle fits your group
            </a>
          </div>
        </Section>
      </div>

      {/* 5. Bangalore one-day */}
      <Section kicker="Bangalore one-day sightseeing" title="Nandi Hills and Isha Foundation, one day">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <ol className="space-y-2">
              {nandi.places!.map((place, i) => (
                <li key={place} className="flex gap-3 border-b border-line/70 pb-2 text-[15px]">
                  <span className="font-display font-semibold text-brand-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span>{place}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/80">
              A round trip from Bangalore. Price is given on enquiry, based on your date and group
              size.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <WaButton message={enquire('the one-day Nandi Hills and Isha Foundation trip')} />
              <a href="/packages/nandi-hills-isha" className="font-bold text-brand-dark underline">
                Trip details
              </a>
            </div>
          </div>
          <figure>
            <img src={photos.nandiHills.src} alt={photos.nandiHills.alt} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" />
            <figcaption className="mt-2 text-xs text-palace">{photos.nandiHills.caption}. Photo: Wikimedia Commons.</figcaption>
          </figure>
        </div>
      </Section>

      {/* 6. Other packages */}
      <div className="border-t border-line bg-white">
        <Section kicker="Then, the longer trips" title="Coorg, Chikmagalur, Goa and more">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(1).map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
          <p className="mt-8 max-w-2xl leading-relaxed text-ink/80">
            Pondicherry, Tirupati, Rameshwaram, Badami, Gokarna, Ooty and other destinations are
            listed with photos on the{' '}
            <a href="/destinations" className="font-bold text-brand-dark underline">destinations page</a>.
            Those are priced on enquiry.
          </p>
        </Section>
      </div>

      <EnquiryBand
        title="Tell us the trip. We will quote the vehicle."
        message={`Hello ${BUSINESS}, I want to enquire about a trip.`}
      />
    </>
  );
}

function PackageCard({ pkg }: { pkg: PackageInfo }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-paper">
      <a href={`/packages/${pkg.slug}`}>
        <img src={pkg.photo.src} alt={pkg.photo.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-dark">{pkg.duration}</p>
        <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug">
          <a href={`/packages/${pkg.slug}`} className="hover:text-brand-dark">{pkg.name}</a>
        </h3>
        <p className="mt-2 text-sm text-ink/75">
          {pkg.fromPrice ? (
            <>
              From <span className="font-bold text-brand-dark">{inr(pkg.fromPrice)}</span>. {pkg.priceNote}
            </>
          ) : (
            pkg.priceNote
          )}
        </p>
        <div className="mt-auto flex flex-wrap gap-3 pt-4">
          <a
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white hover:bg-black"
          >
            Places and prices
          </a>
          <WaButton message={enquire(`the ${pkg.name}`)} label="WhatsApp" className="px-4 py-2.5" />
        </div>
      </div>
    </article>
  );
}

/* ---------------- Airport ---------------- */

export function AirportPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/airport-cabs', label: 'Airport cabs' }]} />
      <PageHero
        kicker="Bangalore airport"
        title="Bangalore airport pickup and drop, from ₹1,500"
        intro="Airport to city and city to airport. Send your flight time, terminal side and pickup or drop point on WhatsApp, and the cab is arranged for that time."
        photo={photos.airport}
      />
      <Section title="Airport cab prices by vehicle">
        <PriceTable
          head={['Vehicle', 'Pickup / drop price', 'Good for']}
          rows={[
            ['Sedan', 1500, 'One or two travellers with regular luggage'],
            ['Maruti Ertiga', 2500, 'Families who need the extra row of seats'],
            ['Innova Crysta', 3000, 'Bigger groups and heavy luggage'],
          ]}
        />
        <Note>
          Need a Tempo Traveller for an airport group pickup? That is priced on enquiry. Message
          the group size and flight time.
        </Note>
        <CtaPair
          className="mt-6"
          message={`Hello ${BUSINESS}, I need a Bangalore airport pickup/drop. My flight time and pickup point are:`}
        />
      </Section>
      <EnquiryBand
        title="Flight landing in Bangalore?"
        message={`Hello ${BUSINESS}, I need a Bangalore airport pickup. My flight lands at:`}
      />
    </>
  );
}

/* ---------------- Local ---------------- */

export function LocalPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/local-packages', label: 'Local packages' }]} />
      <PageHero
        kicker="City running"
        title="Bangalore local package, and the same in Mysore"
        intro="A car and driver for a set number of hours and kilometres. Use it for sightseeing, hospital and college visits, shopping, or a day of work across the city."
        photo={photos.vidhanaSoudha}
      />
      <Section title="Local package prices">
        <div className="grid gap-6 lg:grid-cols-3">
          {localSlabs.map((v) => (
            <div key={v.vehicle} className="rounded-lg border border-line bg-white p-5">
              <h3 className="font-display text-xl font-semibold">{v.vehicle}</h3>
              <dl className="mt-4 space-y-3">
                {v.rows.map((r) => (
                  <div key={r.slab} className="flex items-baseline justify-between border-b border-line/70 pb-2">
                    <dt className="text-sm text-ink/80">{r.slab}</dt>
                    <dd className="font-display text-xl font-semibold text-brand-dark">{inr(r.price)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-ink/75">{v.extra}.</p>
              <WaButton
                className="mt-5 w-full"
                message={enquire(`a local package in a ${v.vehicle}`)}
                label={`Enquire: ${v.vehicle}`}
              />
            </div>
          ))}
        </div>
        <Note>
          The same local package is mentioned for Mysore as for Bangalore. Say which city, your
          pickup point and the slab you want, and the car is confirmed on WhatsApp. Innova Crysta
          is quoted for the 8 hours / 80 km slab; ask for other slabs and extra charges.
        </Note>
      </Section>
      <EnquiryBand
        title="Need a car for a few hours in the city?"
        message={enquire('a Bangalore / Mysore local package')}
      />
    </>
  );
}

/* ---------------- Packages index + detail ---------------- */

export function PackagesPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/packages', label: 'Packages' }]} />
      <PageHero
        kicker="Tour packages"
        title="Packages from Bangalore, priced by vehicle"
        intro="Every package below runs Bangalore to Bangalore. Where a price is printed, it is the vehicle price for that many days. Toll and parking are separate unless the package says otherwise."
      />
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
        <Note>
          More places, including Pondicherry, Tirupati, Rameshwaram, Badami and Pattadakal,
          Gokarna and Murudeshwara, Ooty and Shimoga, are on the{' '}
          <a href="/destinations" className="font-bold text-brand-dark underline">destinations page</a>{' '}
          and priced on enquiry.
        </Note>
      </section>
      <EnquiryBand
        title="Not sure which package fits your days?"
        message={`Hello ${BUSINESS}, I have a few days for a trip from Bangalore. Please suggest a package.`}
      />
    </>
  );
}

export function PackagePage({ pkg }: { pkg: PackageInfo }) {
  const labels = pkg.priceRows?.[0]?.options.map((o) => o.label) ?? [];
  return (
    <>
      <Breadcrumbs
        trail={[
          { href: '/packages', label: 'Packages' },
          { href: `/packages/${pkg.slug}`, label: pkg.name },
        ]}
      />
      <PageHero kicker={pkg.duration} title={pkg.name} intro={pkg.note} photo={pkg.photo} />
      {pkg.places && (
        <Section title="Places covered">
          <ol className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
            {pkg.places.map((place, i) => (
              <li key={place} className="flex gap-3 border-b border-line/70 pb-2.5 text-[15px] leading-relaxed">
                <span className="font-display font-semibold text-brand-dark">{String(i + 1).padStart(2, '0')}</span>
                <span>{place}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}
      <div className="border-y border-line bg-white">
        <Section title={pkg.priceRows ? 'Vehicle prices' : 'Price'}>
          {pkg.priceRows ? (
            <>
              <PriceTable
                head={['Vehicle', ...labels]}
                rows={pkg.priceRows.map((r) => [r.vehicle, ...r.options.map((o) => o.price)])}
              />
              <Note>{pkg.priceNote}</Note>
            </>
          ) : (
            <Note>{pkg.priceNote}</Note>
          )}
          <CtaPair className="mt-6" message={enquire(`the ${pkg.name}`)} />
        </Section>
      </div>
      <Section title="Other packages">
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
      <PageHero
        kicker="Where else we go"
        title="More destinations, priced on enquiry"
        intro="These trips are arranged by cab from Bangalore and Mysore. The price depends on your dates, days and vehicle, so send the destination and group size on WhatsApp and you will get the vehicle price for your trip."
      />
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <article key={d.name} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
              <img src={d.photo.src} alt={d.photo.alt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-display text-xl font-semibold leading-snug">{d.name}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{d.line}</p>
                <div className="mt-auto pt-4">
                  <WaButton message={enquire(`a trip to ${d.name}`)} label="Ask price on WhatsApp" className="w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Andaman and Manali</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Ask us about Andaman and Manali trips. Tell us your dates and how many people are
              travelling.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {enquireOnlyDomestic.map((name) => (
                <WaButton key={name} message={enquire(`a trip to ${name}`)} label={`${name}: enquire`} />
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Trips abroad: ask us</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Enquire about these destinations and we will tell you what can be arranged and at
              what price.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {enquireOnlyInternational.map((name) => (
                <li key={name}>
                  <a
                    href={wa(enquire(`a trip to ${name}`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-semibold hover:border-brand hover:text-brand-dark"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <EnquiryBand
        title="Have a destination in mind that is not listed?"
        message={`Hello ${BUSINESS}, I want to enquire about a trip to:`}
      />
    </>
  );
}

/* ---------------- Fleet ---------------- */

export function FleetPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/fleet', label: 'Vehicles and hire' }]} />
      <PageHero
        kicker="Vehicles"
        title="Sedan, Ertiga, Innova Crysta and Tempo Traveller"
        intro="Four vehicle types cover everything from an airport drop for two people to a group tour. Exact vehicle and seating for your trip are confirmed on WhatsApp before you book."
      />
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((v) => (
            <article key={v.vehicle} className="flex flex-col rounded-lg border border-line bg-white p-5">
              <h2 className="font-display text-xl font-semibold">{v.vehicle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{v.use}</p>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-line/70 pb-2">
                  <dt className="text-ink/70">Airport pickup / drop</dt>
                  <dd className="font-bold text-brand-dark">{v.airport ? inr(v.airport) : 'Enquire'}</dd>
                </div>
                <div className="flex justify-between border-b border-line/70 pb-2">
                  <dt className="text-ink/70">Local 8 hrs / 80 km</dt>
                  <dd className="font-bold text-brand-dark">{v.local8h ? inr(v.local8h) : 'Enquire'}</dd>
                </div>
                <div className="flex justify-between border-b border-line/70 pb-2">
                  <dt className="text-ink/70">Multi-day hire</dt>
                  <dd className="font-bold text-brand-dark">{inr(v.hirePerDay)} / day</dd>
                </div>
              </dl>
              <div className="mt-auto pt-5">
                <WaButton message={enquire(`a ${v.vehicle} for my trip`)} label={`Enquire: ${v.vehicle}`} className="w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="border-y border-line bg-white">
        <Section title="Vehicle hire prices, 2 to 10 days">
          <p className="mb-6 max-w-2xl leading-relaxed text-ink/80">
            Hire by the day for your own route. Driver bata, toll and parking are separate from
            these prices. Ask for the bata amount for your trip when you enquire.
          </p>
          <PriceTable
            head={['Days', ...VEHICLES]}
            rows={hireTable.map((r) => [`${r.days} days`, ...r.prices])}
          />
          <CtaPair className="mt-6" message={enquire('vehicle hire for a few days')} />
        </Section>
      </div>
      <EnquiryBand
        title="Tell us the group size. We will name the vehicle."
        message={`Hello ${BUSINESS}, we are a group travelling. Please suggest a vehicle.`}
      />
    </>
  );
}

/* ---------------- About ---------------- */

export function AboutPage() {
  return (
    <>
      <Breadcrumbs trail={[{ href: '/about', label: 'About' }]} />
      <PageHero
        kicker="About"
        title="Cab facilities from Bangalore and Mysore"
        intro={`${BUSINESS} arranges airport pickup and drop in Bangalore, local packages in Bangalore and Mysore, and tour packages that run Bangalore to Bangalore.`}
        photo={photos.mysorePalace}
      />
      <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
        <div className="space-y-5 text-base leading-relaxed text-ink/85">
          <p>
            The trips on this site are the ones we run: one-day Mysore from Bangalore, Coorg and
            Chikmagalur for two or three days, Goa for three or five days, Nandi Hills with Isha
            Foundation, and the Gaganachukki and Barachukki falls route on the Mysore side.
            Destinations like Pondicherry, Tirupati, Rameshwaram, Badami and Gokarna are arranged
            on enquiry.
          </p>
          <p>
            We take group tours, honeymoon packages, solo trips and family trips. Vehicles are
            Sedan, Maruti Ertiga, Innova Crysta and Tempo Traveller, hired by the trip, by the
            hour in the city, or by the day for two to ten days.
          </p>
          <p>
            Prices are printed on the site so you know the vehicle cost before you call. Toll and
            parking are separate where stated, and driver bata is separate on multi-day hire.
            Booking happens on call or WhatsApp at{' '}
            <a href={PHONE_TEL} className="font-bold text-brand-dark underline">{PHONE_DISPLAY}</a>.
          </p>
        </div>
        <CtaPair className="mt-8" message={`Hello ${BUSINESS}, I want to enquire about a trip.`} />
      </section>
    </>
  );
}

/* ---------------- Contact ---------------- */

export function ContactPage() {
  const [trip, setTrip] = useState('Bangalore airport pickup / drop');
  const [date, setDate] = useState('');
  const [vehicle, setVehicle] = useState('Not sure, please suggest');
  const [passengers, setPassengers] = useState('');
  const [pickup, setPickup] = useState('');

  const message = [
    `Hello ${BUSINESS}, I want to enquire about a trip.`,
    `Trip: ${trip}`,
    date ? `Date: ${date}` : null,
    pickup ? `Pickup point: ${pickup}` : null,
    `Vehicle: ${vehicle}`,
    passengers ? `Passengers: ${passengers}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const inputCls =
    'w-full rounded-md border border-line bg-white px-3.5 py-3 text-[15px] outline-none focus:border-brand';
  const labelCls = 'mb-1.5 block text-sm font-bold';

  return (
    <>
      <Breadcrumbs trail={[{ href: '/contact', label: 'Contact' }]} />
      <PageHero
        kicker="Contact"
        title="Call or WhatsApp. That is the booking desk."
        intro={`Enquiries come to ${PHONE_DISPLAY} on call and WhatsApp. Fill the form and it opens WhatsApp with your trip details already written.`}
      />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-5">
        <form
          className="rounded-lg border border-line bg-white p-6 lg:col-span-3"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(wa(message), '_blank', 'noopener,noreferrer');
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="trip" className={labelCls}>Trip</label>
              <select id="trip" value={trip} onChange={(e) => setTrip(e.target.value)} className={inputCls}>
                <option>Bangalore airport pickup / drop</option>
                <option>Bangalore local package</option>
                <option>Mysore local package</option>
                {packages.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
                <option>Vehicle hire for 2 to 10 days</option>
                <option>Another destination</option>
              </select>
            </div>
            <div>
              <label htmlFor="date" className={labelCls}>Date</label>
              <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label htmlFor="passengers" className={labelCls}>Passengers</label>
              <input
                id="passengers"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="How many people"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="vehicle" className={labelCls}>Vehicle</label>
              <select id="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={inputCls}>
                <option>Not sure, please suggest</option>
                {VEHICLES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pickup" className={labelCls}>Pickup point</label>
              <input
                id="pickup"
                type="text"
                placeholder="Area, hotel, airport terminal"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-md bg-wa px-5 py-3.5 text-base font-bold text-white hover:opacity-90"
          >
            Send enquiry on WhatsApp
          </button>
          <p className="mt-3 text-xs leading-relaxed text-palace">
            The form does not store anything. It writes your message and opens WhatsApp; you press
            send there.
          </p>
        </form>
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Prefer to talk?</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Call {PHONE_DISPLAY} and say the trip and date. If the call is missed, leave the same
              details on WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <CallButton />
              <WaButton message={`Hello ${BUSINESS}, I want to enquire about a trip.`} label="WhatsApp enquiry" />
            </div>
          </div>
          <Note>
            Toll and parking are separate where the package says so. On multi-day vehicle hire,
            driver bata is separate from the vehicle price. Both are confirmed in your WhatsApp
            conversation before the trip.
          </Note>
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
      <PageHero
        kicker="Questions"
        title="Toll, parking, driver bata and booking"
        intro="The things people ask before booking a cab with us, answered with the same numbers printed on the package pages."
      />
      <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <h2 className="font-display text-xl font-semibold">{f.q}</h2>
              <p className="mt-2 leading-relaxed text-ink/80">{f.a}</p>
            </div>
          ))}
        </div>
        <CtaPair className="mt-8" message={`Hello ${BUSINESS}, I have a question about a trip.`} />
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
      <PageHero
        kicker="Credits"
        title="Photo credits"
        intro="Destination photos on this site are freely licensed images from Wikimedia Commons. Each photo links to its Commons file page, where the photographer and licence are recorded. The Mysuru Holidays logo belongs to the business."
      />
      <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
        <ul className="divide-y divide-line border-y border-line">
          {all.map((p) => (
            <li key={p.src} className="flex items-center gap-4 py-3">
              <img src={p.src} alt="" className="h-12 w-16 shrink-0 rounded object-cover" loading="lazy" />
              <div className="text-sm">
                <span className="font-semibold">{p.caption}</span>
                <br />
                <a href={p.filePage} target="_blank" rel="noopener noreferrer" className="break-all text-brand-dark underline">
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
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <img src="/logo.svg" alt="Mysuru Holidays logo" className="mx-auto h-16 w-auto" width={992} height={431} />
      <h1 className="mt-8 font-display text-4xl font-semibold">This page is not on our route</h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink/80">
        The page you asked for does not exist. Airport cabs, local packages and tour packages are
        all linked from the home page, or just call us and say where you want to go.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/" className="inline-flex items-center rounded-md bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark">
          Go to home page
        </a>
        <CallButton />
        <WaButton message={`Hello ${BUSINESS}, I want to enquire about a trip.`} label="WhatsApp enquiry" />
      </div>
    </section>
  );
}
