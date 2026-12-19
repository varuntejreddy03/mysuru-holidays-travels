import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import {
  BUSINESS,
  PHONE_DISPLAY,
  PHONE_TEL,
  enquireMessage,
  inr,
  packages,
  wa,
  type Photo,
} from './data';

/* Shared chrome + primitives (Roles A/B/F). Visual system in index.css. */


/* Letter-by-letter heading: staggered entrance on load/scroll, tap or
   Enter/Space replays a wave. Accessible name is the plain text via
   aria-label; split spans are aria-hidden. Reduced-motion = static (CSS). */
export type HeadingPart = { text: string; className?: string; unit?: boolean; strong?: boolean };

export function AnimatedHeading({
  as: Tag = 'h2',
  text,
  lines,
  className = '',
  immediate = false,
}: {
  as?: 'h1' | 'h2';
  text: string;
  /** Optional line/segment layout; defaults to one line of plain text. */
  lines?: HeadingPart[][];
  className?: string;
  /** Animate on load (hero / page H1) instead of on scroll into view. */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [state, setState] = useState<'static' | 'pending' | 'in'>(immediate ? 'in' : 'static');
  const [wave, setWave] = useState(0);
  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setState('pending');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('in');
          io.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -4% 0px' },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => setState('in'), 2400);
    return () => { io.disconnect(); window.clearTimeout(fallback); };
  }, [immediate]);
  const replay = () => { setState('in'); setWave((w) => w + 1); };
  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replay(); }
  };
  let idx = 0;
  const renderPart = (part: HeadingPart, key: string) => {
    if (part.unit) {
      const i = idx; idx += 3;
      const style = { '--i': i } as CSSProperties;
      return part.strong ? (
        <strong key={key} className={`mh-letter-unit ${part.className ?? ''}`} style={style}>{part.text}</strong>
      ) : (
        <span key={key} className={`mh-letter-unit ${part.className ?? ''}`} style={style}>{part.text}</span>
      );
    }
    return (
      <span key={key} className={part.className}>
        {part.text.split(' ').map((word, wi, words) => (
          <span key={wi}>
            <span className="mh-word">
              {[...word].map((ch, ci) => {
                const i = idx++;
                return (
                  <span key={ci} className="mh-letter" style={{ '--i': i } as CSSProperties}>{ch}</span>
                );
              })}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    );
  };
  const lineList = lines ?? [[{ text }]];
  return (
    <Tag
      ref={ref}
      className={`mh-anim-heading ${className}`}
      aria-label={text}
      title="Tap to replay animation"
      tabIndex={0}
      onClick={replay}
      onKeyDown={onKeyDown}
      data-letter-state={state}
    >
      <span key={wave} aria-hidden="true" className={`mh-letters ${wave > 0 ? 'mh-letters-wave' : ''}`}>
        {lineList.map((line, li) => (
          <span key={li} className={lines ? 'mh-anim-line' : undefined}>
            {line.map((part, pi) => renderPart(part, `${li}-${pi}`))}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mh-container ${className}`}>{children}</div>;
}

export function ArrowIcon({ className = '' }: { className?: string } = {}) {
  return (
    <svg
      className={`mh-arrow ${className}`}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PhoneIcon({ className = '' }: { className?: string } = {}) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function WaIcon({ className = '' }: { className?: string } = {}) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export function CallButton({
  className = '',
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={PHONE_TEL}
      aria-label={`Call ${PHONE_DISPLAY}`}
      className={`mh-btn mh-btn-call group min-h-12 rounded-[13px] focus-visible:outline-offset-2 ${className}`}
    >
      <PhoneIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110" />
      {label ?? `Call ${PHONE_DISPLAY}`}
    </a>
  );
}

export function WaButton({
  message,
  label = 'WhatsApp enquiry',
  ariaLabel,
  className = '',
}: {
  message: string;
  label?: string;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <a
      href={wa(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} on WhatsApp to ${PHONE_DISPLAY}`}
      className={`mh-btn mh-btn-wa group min-h-12 rounded-[13px] focus-visible:outline-offset-2 ${className}`}
    >
      <WaIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-110" />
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

/** Hero fare baseline: small From, 36–40px amount, 14px unit where verified. */
export function FareBaseline({
  amount,
  unit,
  from = true,
  small = false,
  className = '',
}: {
  amount: number;
  unit?: string;
  from?: boolean;
  small?: boolean;
  className?: string;
}) {
  return (
    <p className={`mh-fare-baseline tabular-nums ${className}`}>
      {from && <span className="mh-fare-from">From</span>}
      <span className={`mh-fare-amount ${small ? 'mh-fare-amount-sm' : ''}`} data-count={amount} aria-label={inr(amount)}>{inr(amount)}</span>
      {unit && <span className="mh-fare-unit">{unit}</span>}
    </p>
  );
}

/**
 * Route line for confirmed itineraries only. Stop names are readable at all
 * times; the line draws once (420ms) when scrolled into view. Without JS or
 * IntersectionObserver the line is simply present.
 */
export function RouteLine({
  places,
  columns = false,
  onWhite = false,
}: {
  places: string[];
  columns?: boolean;
  onWhite?: boolean;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const [state, setState] = useState<'static' | 'pending' | 'draw'>('static');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setState('pending');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('draw');
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol
      ref={ref}
      data-route-state={state === 'static' ? undefined : state}
      className={`mh-route ${columns ? 'mh-route-cols' : ''} ${onWhite ? 'mh-route-on-white' : ''}`}
    >
      {places.map((place) => (
        <li key={place}>{place}</li>
      ))}
    </ol>
  );
}

/* Main nav: Home first, then the five-package site's key pages.
   Local packages, FAQ and payment stay reachable from footer / contact. */
const NAV = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/packages', label: 'Packages', icon: 'map' },
  { href: '/airport-cabs', label: 'Airport cabs', icon: 'plane' },
  { href: '/fleet', label: 'Vehicles', icon: 'car' },
  { href: '/about', label: 'About', icon: 'info' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
] as const;

type NavIconName = (typeof NAV)[number]['icon'];

function NavIcon({ name, className = '' }: { name: NavIconName; className?: string }) {
  const paths: Record<NavIconName, ReactNode> = {
    home: <path d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z" />,
    map: <><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" /><path d="M9 4v14M15 6v14" /></>,
    plane: <path d="M21.5 15.5v-2l-8.5-5V3.2a1.2 1.2 0 0 0-2.4 0v5.3l-8.5 5v2l8.5-2.6v5l-2.3 1.7v1.6l3.5-1 3.5 1v-1.6L13 17.9v-5l8.5 2.6Z" />,
    car: <><path d="M5 16 6.6 9.8A2 2 0 0 1 8.5 8.3h7a2 2 0 0 1 1.9 1.5L19 16" /><path d="M4 16h16v4h-2.5v-1.5h-11V20H4Z" /><circle cx="7.5" cy="16.5" r=".6" fill="currentColor" /><circle cx="16.5" cy="16.5" r=".6" fill="currentColor" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="8" r=".7" fill="currentColor" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  };
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function isActive(path: string, href: string) {
  const base = href.split('#')[0];
  if (base === '/') return path === '/';
  return path === base || path.startsWith(base + '/');
}

/** Loading A: real logo fades in, orange plane arcs over it, road line
 *  draws — under 1s, once per session, never blocks content, skipped
 *  entirely under prefers-reduced-motion. */
export function LogoLoader() {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('mh-loader-seen')) return;
      sessionStorage.setItem('mh-loader-seen', '1');
    } catch { /* private mode: still show once */ }
    setShow(true);
    const hide = window.setTimeout(() => setShow(false), 1050);
    return () => window.clearTimeout(hide);
  }, []);
  useEffect(() => {
    if (!show || !ref.current) return;
    let ctx: { revert: () => void } | undefined;
    import('gsap').then(({ gsap }) => {
      if (!ref.current) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
        tl.fromTo('.mh-loader__logo', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 })
          .fromTo('.mh-loader__plane', { x: -90, y: 14, rotate: -18, opacity: 0 },
            { keyframes: [
                { x: -30, y: -22, rotate: 4, opacity: 1, duration: 0.28 },
                { x: 55, y: -30, rotate: 14, duration: 0.28 },
                { x: 105, y: -6, rotate: 24, opacity: 0, duration: 0.2 },
              ] }, 0.05)
          .fromTo('.mh-loader__road', { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.1)
          .to(ref.current, { opacity: 0, duration: 0.22 }, 0.82);
      }, ref);
    }).catch(() => setShow(false));
    return () => ctx?.revert();
  }, [show]);
  if (!show) return null;
  return (
    <div ref={ref} className="mh-loader" aria-hidden="true">
      <div className="mh-loader__inner">
        <svg className="mh-loader__plane" width="30" height="30" viewBox="0 0 24 24" fill="#f47a31"><path d="M21.5 15.5v-2l-8.5-5V3.2a1.2 1.2 0 0 0-2.4 0v5.3l-8.5 5v2l8.5-2.6v5l-2.3 1.7v1.6l3.5-1 3.5 1v-1.6L13 17.9v-5l8.5 2.6Z"/></svg>
        <img src="/logo.svg" alt="" className="mh-loader__logo" width={992} height={431} />
        <span className="mh-loader__road" />
      </div>
    </div>
  );
}

/** GSAP scroll motion: package cards rise in stagger once, fare amounts
 *  count up once. Static under prefers-reduced-motion; content is fully
 *  readable before/without JS (real prices are in the markup). */
export function MotionEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        ScrollTrigger.batch('.mh-package-card', {
          start: 'top 88%',
          once: true,
          onEnter: (els) => gsap.fromTo(els, { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' }),
        });
        gsap.utils.toArray<HTMLElement>('.mh-fare-amount[data-count]').forEach((el) => {
          const target = Number(el.dataset.count);
          if (!target) return;
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target, duration: 0.9, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            onUpdate: () => { el.textContent = inr(Math.round(obj.v)); },
            onComplete: () => { el.textContent = inr(target); },
          });
        });
      });
    }).catch(() => { /* motion is enhancement only */ });
    return () => { cancelled = true; ctx?.revert(); };
  }, []);
  return null;
}

export function Header({ path }: { path: string }) {
  const [menu, setMenu] = useState<'closed' | 'open' | 'closing'>('closed');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const open = menu === 'open';
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = (returnFocus: boolean) => {
    setMenu((current) => (current === 'open' ? 'closing' : current));
    window.setTimeout(() => setMenu('closed'), 150);
    if (returnFocus) menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    // Background interaction: inert everything outside the header while open.
    const background = document.querySelectorAll('main, footer, .mh-mobile-bar');
    background.forEach((el) => el.setAttribute('inert', ''));
    navRef.current?.querySelector<HTMLElement>('a')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [
          logoRef.current,
          menuButtonRef.current,
          ...(navRef.current
            ? Array.from(navRef.current.querySelectorAll<HTMLElement>('a[href]'))
            : []),
        ].filter(Boolean) as HTMLElement[];
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onResize = () => {
      if (desktop.matches) setMenu('closed');
    };
    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      background.forEach((el) => el.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <header data-scrolled={scrolled || undefined} className="mh-header sticky top-0 z-40 border-b border-line bg-[#fffdf8]/95 shadow-[0_1px_16px_rgb(32_27_23/0.06)] backdrop-blur-md">
      <div className="mh-container mh-header__inner flex min-h-[4.25rem] items-center justify-between gap-2 py-1.5 sm:gap-3">
        <a
          ref={logoRef}
          href="/"
          className="flex min-h-12 shrink-0 items-center rounded-[13px] px-1 focus-visible:outline-offset-2"
          aria-label={`${BUSINESS} home`}
          aria-current={path === '/' ? 'page' : undefined}
        >
          <img src="/logo.svg" alt="" className="mh-header__logo h-11 w-auto sm:h-12" width={992} height={431} />
        </a>
        <nav className="mh-main-nav hidden items-center lg:flex" aria-label="Main">
          <div className="mh-main-nav__pill">
          {NAV.map((item) => {
            const active = isActive(path, item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`mh-nav-link ${active ? 'is-active' : ''}`}
              >
                <NavIcon name={item.icon} className="mh-nav-link__icon" />
                <span>{item.label}</span>
              </a>
            );
          })}
          </div>
          <a href={PHONE_TEL} aria-label={`Call ${PHONE_DISPLAY}`} className="mh-btn mh-btn-call group ml-2 min-h-12 shrink-0 whitespace-nowrap rounded-full px-3 tabular-nums focus-visible:outline-offset-2 xl:px-4">
            <PhoneIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110" />
            <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
          </a>
          <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp" className="ml-2 shrink-0 rounded-full px-3.5" />
        </nav>
        {/* Mobile header: logo + Home + menu. Call/WhatsApp live in the bottom bar. */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href="/"
            aria-label="Home"
            aria-current={path === '/' ? 'page' : undefined}
            className={`mh-mobile-home ${path === '/' ? 'is-active' : ''}`}
          >
            <NavIcon name="home" />
            <span>Home</span>
          </a>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => (open ? closeMenu(false) : setMenu('open'))}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="mh-icon-link mh-menu-button min-h-12 min-w-12 rounded-full border border-line-strong bg-white focus-visible:outline-offset-2"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className={`transition-transform duration-200 ease-out motion-reduce:transition-none ${open ? 'rotate-90' : ''}`}>
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </div>
      {menu !== 'closed' && (
        <nav
          ref={navRef}
          id="mobile-nav"
          data-state={open ? 'open' : 'closing'}
          className="mh-mobile-nav max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-white shadow-[0_18px_32px_rgb(32_27_23/0.10)] lg:hidden"
          aria-label="Mobile"
        >
          <div className="mh-container pb-5 pt-3">
            <div className="mh-mobile-nav__grid">
            {NAV.map((item) => {
              const active = isActive(path, item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`mh-mobile-nav__tile ${item.href === '/' ? 'is-home' : ''} ${active ? 'is-active' : ''}`}
                >
                  <span className="mh-mobile-nav__icon"><NavIcon name={item.icon} /></span>
                  <span>{item.label}</span>
                  {active && <span className="mh-mobile-nav__dot" aria-hidden="true" />}
                </a>
              );
            })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 pb-1 [&>a]:w-full">
              <CallButton label="Call now" />
              <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

const FOOTER_SERVICES = [
  { href: '/', label: 'Home' },
  { href: '/airport-cabs', label: 'Bangalore airport pickup and drop' },
  { href: '/local-packages', label: 'Bangalore and Mysore local packages' },
  { href: '/fleet', label: 'Vehicles and 2–10 day hire' },
  { href: '/packages', label: 'All 5 tour packages' },
];

const FOOTER_LINKS = [
  { href: '/contact', label: 'Contact and enquiry form' },
  { href: '/contact#payment', label: 'Pay by UPI' },
  { href: '/faq', label: 'Questions and answers' },
  { href: '/about', label: 'About us' },
];

const shortName = (slug: string) =>
  ({ 'rameshwaram-dhanushkodi': 'Rameshwaram–Dhanushkodi', lepakshi: 'Lepakshi', 'murudeshwara-yana-jog-mirjan': 'Murudeshwara–Yana–Jog–Mirjan', hampi: 'Hampi', chitradurga: 'Chitradurga' } as Record<string, string>)[slug] ?? slug;

export function Footer() {
  return (
    <footer className="mh-footer bg-ink text-white">
      <div className="border-b border-white/15">
        <div className="mh-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7">
          <div>
            <p className="font-display text-[22px] font-[650] leading-7">Planning a trip from Bangalore?</p>
            <p className="mt-1 text-[15px] text-[#d8cfc2]">Send your date, pickup point and group size. Fare confirmed on WhatsApp.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WaButton message={`Hello ${BUSINESS}, I want to enquire about a cab.`} label="WhatsApp us" />
            <a href={PHONE_TEL} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-5 font-[650] text-white transition-colors hover:border-brand hover:text-brand">
              <PhoneIcon className="h-5 w-5" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
      <div className="mh-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-14">
        <div>
          <div className="inline-block rounded-[14px] bg-white p-2.5 shadow-[0_2px_10px_rgb(0_0_0/0.18)]">
            <img src="/logo.svg" alt="Mysuru Holidays logo" className="h-11 w-auto sm:h-12" width={992} height={431} loading="lazy" />
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-6 text-[#d8cfc2]">
            Cabs from Bangalore and Mysore — airport pickup and drop, local packages, vehicle
            hire and five Bangalore-to-Bangalore tour packages.
          </p>
          <p className="mt-4 text-[15px] leading-6 text-[#d8cfc2]">Group, honeymoon, solo and family trips.</p>
        </div>
        <nav aria-label="Tour packages">
          <h2 className="mh-card-title text-white">Our 5 tour packages</h2>
          <ul className="mt-2 text-[15px] leading-6 text-[#e6ded2]">
            {packages.map((pkg) => (
              <li key={pkg.slug}>
                <a className="flex min-h-11 items-center justify-between gap-3 rounded-md py-1 underline-offset-4 transition-colors hover:text-brand hover:underline" href={`/packages/${pkg.slug}`}>
                  <span>{shortName(pkg.slug)}</span>
                  <span className="shrink-0 text-[13px] tabular-nums text-[#cbbfa9]">{pkg.fromPrice ? `from ${inr(pkg.fromPrice)}` : 'on enquiry'}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <h2 className="mh-card-title text-white">Services</h2>
          <ul className="mt-2 text-[15px] leading-6 text-[#e6ded2]">
            {FOOTER_SERVICES.map((item) => (
              <li key={item.href}><a className="inline-flex min-h-11 items-center rounded-md py-1 underline-offset-4 transition-colors hover:text-brand hover:underline" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mh-card-title text-white">Help and booking</h2>
          <ul className="mt-2 text-[15px] leading-6 text-[#e6ded2]">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}><a className="inline-flex min-h-11 items-center rounded-md py-1 underline-offset-4 transition-colors hover:text-brand hover:underline" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
          <p className="mt-4 max-w-xs text-[14px] leading-6 text-[#cbbfa9]">Pay by UPI after the fare is agreed, then send the UTR number on WhatsApp.</p>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div className="mh-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-[13px] leading-5 text-[#d8cfc2]">
          <span>© {new Date().getFullYear()} {BUSINESS}</span>
          <span>Toll and parking separate where stated. Driver bata separate on multi-day hire.</span>
          <a href="#top" className="inline-flex min-h-11 items-center font-[650] text-white underline-offset-4 hover:text-brand hover:underline">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

/** Sticky WhatsApp draft names the current trip; on Contact it respects the form. */
function mobileBarMessage(path: string): string {
  const pkg = packages.find((p) => path === `/packages/${p.slug}`);
  if (pkg) return enquireMessage(`the ${pkg.heading} (${pkg.duration})`);
  switch (path) {
    case '/airport-cabs':
      return `Hello ${BUSINESS}, I would like to enquire about a Bangalore airport cab. My flight time, terminal and pickup or drop location are:`;
    case '/local-packages':
      return enquireMessage('a local cab package in Bangalore or Mysore');
    case '/packages':
      return enquireMessage('a tour package');
    case '/fleet':
      return enquireMessage('vehicle hire for a few days');
    case '/faq':
      return `Hello ${BUSINESS}, I have a question about a trip.`;
    default:
      return `Hello ${BUSINESS}, I want to enquire about a cab.`;
  }
}

export function MobileBar({ path = '/' }: { path?: string }) {
  const [formHasEntries, setFormHasEntries] = useState(false);
  const isContact = path === '/contact';

  useEffect(() => {
    if (!isContact) return;
    const onState = (e: Event) => {
      setFormHasEntries(Boolean((e as CustomEvent<{ hasEntries: boolean }>).detail?.hasEntries));
    };
    window.addEventListener('mh-contact-form-state', onState);
    return () => window.removeEventListener('mh-contact-form-state', onState);
  }, [isContact]);

  const waClass =
    'group flex min-h-14 items-center justify-center gap-2 bg-wa px-3 text-[15px] font-semibold leading-5 text-white transition-colors duration-150 hover:bg-wa-dark focus-visible:outline-offset-[-3px] active:bg-wa-active';

  return (
    <nav
      aria-label="Call or WhatsApp"
      className="mh-mobile-bar fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line bg-white lg:hidden"
    >
      <a
        href={PHONE_TEL}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className="group flex min-h-14 items-center justify-center gap-2 border-r border-line px-3 text-[15px] font-semibold leading-5 text-ink transition-colors duration-150 hover:bg-paper focus-visible:outline-offset-[-3px] active:bg-paper-deep"
      >
        <PhoneIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110" /> Call now
      </a>
      {isContact && formHasEntries ? (
        <button
          type="button"
          className={waClass}
          aria-label="Continue to WhatsApp with your form details"
          onClick={() => window.dispatchEvent(new CustomEvent('mh-contact-submit'))}
        >
          <WaIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-110" /> WhatsApp
        </button>
      ) : (
        <a
          href={wa(mobileBarMessage(path))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp enquiry to ${PHONE_DISPLAY}`}
          className={waClass}
        >
          <WaIcon className="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-110" /> WhatsApp
        </a>
      )}
    </nav>
  );
}

export function Breadcrumbs({ trail }: { trail: { href: string; label: string }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mh-container pt-3 text-sm font-medium leading-5 text-body ${trail.length === 1 ? 'max-sm:hidden' : ''}`}
    >
      <ol className="flex flex-wrap items-center gap-x-1.5">
        <li>
          <a
            href="/"
            className="-ml-1 inline-flex min-h-11 items-center rounded-md px-1 font-semibold text-brand-dark underline-offset-4 transition-colors duration-150 hover:text-brand-darker hover:underline focus-visible:outline-offset-1"
          >
            Home
          </a>
        </li>
        {trail.map((t, i) => (
          <li key={t.href} className={`flex min-w-0 items-center gap-x-1.5 ${i === trail.length - 1 ? 'max-sm:hidden' : ''}`}>
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-line-strong"><path d="m9 6 6 6-6 6" /></svg>
            {i === trail.length - 1 ? (
              <span aria-current="page" className="inline-flex min-h-11 min-w-0 items-center truncate text-ink">
                {t.label}
              </span>
            ) : (
              <a
                href={t.href}
                className="inline-flex min-h-11 items-center rounded-md px-1 font-semibold text-brand-dark underline-offset-4 transition-colors duration-150 hover:text-brand-darker hover:underline focus-visible:outline-offset-1"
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

/** Photo as remapped to local files may also carry responsive variants. */
type HeroPhoto = Photo & {
  srcSet?: string;
  sizes?: string;
  height?: number;
  position?: string;
  objectPosition?: string;
};

export function PageHero({
  kicker,
  title,
  intro,
  photo,
  priority = true,
  children,
  className = '',
}: {
  kicker: string;
  title: string;
  intro: string;
  photo?: HeroPhoto;
  /** Hero photos load eagerly; pass false only for below-fold reuse. */
  priority?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mh-container pb-[calc(var(--space-section)/2)] pt-5 ${className}`}>
      <p className="mh-kicker">{kicker}</p>
      <AnimatedHeading as="h1" immediate text={title} className="mh-h1 mt-2.5 max-w-3xl" />
      <p className="mh-lead mt-4">{intro}</p>
      {children}
      {photo && (
        <figure className="mt-8">
          <div className="mh-hero-media rounded-[24px] shadow-[0_10px_32px_rgb(32_27_23/0.12)] ring-1 ring-line sm:rounded-[28px]">
            <img
              src={photo.src}
              srcSet={photo.srcSet}
              sizes="(min-width: 1160px) 1112px, (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/9] lg:aspect-[21/10]"
              style={
                photo.objectPosition ?? photo.position
                  ? { objectPosition: photo.objectPosition ?? photo.position }
                  : undefined
              }
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
            />
          </div>
          <figcaption className="mt-2.5 text-[13px] leading-5 text-body">
            {photo.caption}.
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
  const ref = useRef<HTMLElement>(null);
  const [reveal, setReveal] = useState<'static' | 'pending' | 'in'>('static');
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setReveal('pending');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setReveal('in');
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => setReveal('in'), 1600);
    return () => { io.disconnect(); window.clearTimeout(fallback); };
  }, []);
  return (
    <section ref={ref} id={id} data-reveal={reveal === 'static' ? undefined : reveal} className={`mh-container mh-section scroll-mt-20 ${className}`}>
      {kicker && <p className="mh-kicker">{kicker}</p>}
      <AnimatedHeading text={title} className={`mh-h2 max-w-3xl ${kicker ? 'mt-2.5' : ''}`} />
      {intro && <p className="mh-lead mt-3">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** FareList table: semantic headers, right-aligned tabular amounts. */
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
  const numericCol = head.map((_, j) => rows.some((row) => typeof row[j] === 'number'));
  const wide = head.length >= 4;
  return (
    <div className={`mh-fare-surface overflow-x-clip rounded-[20px] shadow-[0_2px_14px_rgb(32_27_23/0.05)] ${className}`}>
      <table className={`mh-fare-table tabular-nums ${wide ? 'table-fixed' : ''}`}>
        <caption className="sr-only">{caption ?? `Prices by ${head.join(', ')}`}</caption>
        <thead>
          <tr>
            {head.map((h, j) => (
              <th
                key={h}
                scope="col"
                className={`${wide && j === 0 ? 'w-[27%]' : ''} ${numericCol[j] ? 'mh-num' : ''} break-words max-sm:px-3 max-sm:py-2.5 max-sm:text-[13px] max-sm:leading-4`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="transition-colors duration-150 hover:bg-paper/70">
              {row.map((cell, j) => {
                const cls = `${numericCol[j] ? 'mh-num' : ''} break-words max-sm:px-3 max-sm:py-3 max-sm:text-sm max-sm:leading-5`;
                if (j === 0 && highlightFirstCol) {
                  return (
                    <th key={j} scope="row" className={cls}>
                      {typeof cell === 'number' ? inr(cell) : cell}
                    </th>
                  );
                }
                return (
                  <td key={j} className={`${cls} ${typeof cell === 'number' ? 'mh-price' : 'text-body'}`}>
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
  return <p className={`mh-note mt-4 rounded-r-[14px] bg-paper-deep/45 py-3 pr-4 ${className}`}>{children}</p>;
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
    <section className="border-y border-line bg-paper-deep shadow-[inset_0_1px_0_rgb(255_255_255/0.55)]">
      <div className="mh-container flex flex-col gap-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12">
        <div className="max-w-xl">
          <AnimatedHeading text={title} className="mh-h2" />
          <p className="mt-2 text-[15px] leading-6 text-body">{intro}</p>
        </div>
        <CtaPair message={message} className="w-full shrink-0 lg:w-auto" />
      </div>
    </section>
  );
}
