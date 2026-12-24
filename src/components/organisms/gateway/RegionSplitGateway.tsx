'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import gsap from 'gsap';
import GatewayPanel from '@/components/molecules/GatewayPanel';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { GATEWAY_REGIONS, type GatewaySide } from '@/constants/gatewayData';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const SKEW = 6;
const IDLE = 50;
const HOVER: Record<GatewaySide, number> = { ksa: 57, eg: 43 };
const SLIDE_INTERVAL_MS = 5500;
const SLIDE_COUNT = 3;
const MAX_WAIT_MS = 1500;

const ksaPolygon = (split: number, skew: number) =>
  `polygon(0 0, ${split + skew}% 0, ${split - skew}% 100%, 0 100%)`;
const egPolygon = (split: number, skew: number) =>
  `polygon(${split + skew}% 0, 100% 0, 100% 100%, ${split - skew}% 100%)`;

const rootStyle = {
  '--ksa-clip': ksaPolygon(IDLE, SKEW),
  '--eg-clip': egPolygon(IDLE, SKEW),
} as CSSProperties;

export default function RegionSplitGateway() {
  const { lang, setLang } = useLanguage();
  const isAr = lang === 'ar';
  const rootRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<SVGLineElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const state = useRef({ split: IDLE, skew: SKEW });
  const [side, setSide] = useState<GatewaySide | null>(null);
  const [slideState, setSlideState] = useState<{ active: number; prev: number | null }>({
    active: 0,
    prev: null,
  });

  const apply = () => {
    const root = rootRef.current;
    if (!root) return;
    const { split, skew } = state.current;
    root.style.setProperty('--ksa-clip', ksaPolygon(split, skew));
    root.style.setProperty('--eg-clip', egPolygon(split, skew));
    const line = lineRef.current;
    if (line) {
      line.setAttribute('x1', String(split + skew));
      line.setAttribute('x2', String(split - skew));
    }
    if (crestRef.current) crestRef.current.style.left = `${split}%`;
  };

  const goTo = (split: number) => {
    gsap.to(state.current, {
      split,
      duration: 0.8,
      ease: 'power3.out',
      overwrite: 'auto',
      onUpdate: apply,
    });
  };

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      state.current.split = IDLE;
      state.current.skew = SKEW;
      apply();
      return undefined;
    }

    let cancelled = false;
    let started = false;
    let introTl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      state.current.skew = 0;
      apply();

      introTl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
      introTl
        .to(state.current, { skew: SKEW, duration: 1.3, ease: 'power3.inOut', onUpdate: apply })
        .fromTo(
          '[data-bg]',
          { scale: 1.1 },
          { scale: 1, duration: 1.5, ease: 'power2.out', clearProps: 'transform' },
          0
        )
        .fromTo(
          '[data-reveal]',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, clearProps: 'opacity,transform' },
          0.35
        )
        .fromTo(
          '[data-ghost]',
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 0.9, clearProps: 'opacity,transform' },
          0.3
        )
        .fromTo(
          '[data-crest]',
          { scale: 0, rotate: -90 },
          { scale: 1, rotate: 0, duration: 0.85, ease: 'back.out(1.8)' },
          0.65
        );

      gsap.fromTo(
        '[data-bg-zoom]',
        { scale: 1, transformOrigin: '50% 50%' },
        {
          scale: 1.09,
          duration: 11,
          delay: 0.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        }
      );
    }, root);

    const start = () => {
      if (cancelled || started) return;
      started = true;
      root.style.opacity = '1';
      introTl?.play();
    };

    // Start when the visible images are decoded, or after MAX_WAIT_MS on slow networks
    const fallback = window.setTimeout(start, MAX_WAIT_MS);
    const critical = Array.from(root.querySelectorAll<HTMLImageElement>('img[data-critical]'));
    Promise.allSettled(critical.map((img) => img.decode())).then(start);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      root.style.opacity = '';
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Synchronized 3-slide crossfade on both panels (paused in hidden tabs)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let timer: number | null = null;

    const clearTimer = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      clearTimer();
      if (document.hidden) return;
      timer = window.setInterval(() => {
        setSlideState((current) => ({
          active: (current.active + 1) % SLIDE_COUNT,
          prev: current.active,
        }));
      }, SLIDE_INTERVAL_MS);
    };

    startTimer();

    const handleVisibility = () => {
      if (document.hidden) {
        clearTimer();
      } else {
        startTimer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      clearTimer();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const enter = (s: GatewaySide) => (e: ReactPointerEvent<HTMLAnchorElement>) => {
    setSide(s);
    if (e.pointerType === 'mouse') goTo(HOVER[s]);
  };

  const leave = () => {
    setSide(null);
    goTo(IDLE);
  };

  const spotlight = (e: ReactPointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={rootRef}
      dir="ltr"
      aria-label="Khater Regional Selection — Saudi Arabia and Egypt"
      onPointerLeave={leave}
      style={rootStyle}
      className="relative isolate grid w-full grid-cols-1 overflow-hidden bg-brand-black text-brand-white transition-opacity duration-500 motion-safe:opacity-0 lg:block lg:h-svh lg:min-h-[640px]"
    >
      {/* Floating EN / AR switcher pill */}
      <div
        role="group"
        aria-label="Language switcher"
        className="fixed top-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/25 bg-black/70 p-1 text-[11px] font-semibold backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
      >
        <button
          type="button"
          onClick={() => setLang('en')}
          aria-pressed={lang === 'en'}
          className={`rounded-full px-3 py-1 tracking-[0.14em] transition-colors ${
            lang === 'en' ? 'bg-white text-brand-black' : 'text-white/75 hover:text-white'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLang('ar')}
          aria-pressed={lang === 'ar'}
          className={`rounded-full px-3 py-1 transition-colors ${
            lang === 'ar' ? 'bg-white text-brand-black' : 'text-white/75 hover:text-white'
          }`}
        >
          العربية
        </button>
      </div>

      {GATEWAY_REGIONS.map((region) => (
        <GatewayPanel
          key={region.id}
          region={region}
          activeSide={side}
          activeSlideIndex={slideState.active}
          prevSlideIndex={slideState.prev}
          onEnter={enter(region.id)}
          onMove={spotlight}
          onFocusPanel={() => {
            setSide(region.id);
            goTo(HOVER[region.id]);
          }}
          onBlurPanel={leave}
        />
      ))}

      {/* Diagonal divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
      >
        <line
          ref={lineRef}
          x1={IDLE + SKEW}
          y1="0"
          x2={IDLE - SKEW}
          y2="100"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Mobile horizontal divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-px bg-white/20 lg:hidden"
      />

      {/* Heritage seal on the divider */}
      <div
        ref={crestRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
      >
        <div
          data-crest
          className="grid h-28 w-28 place-items-center rounded-full border border-white/30 bg-black/75 text-center shadow-[0_12px_40px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/60 rtl:tracking-normal">
              {isAr ? 'تأسست' : 'Est.'}
            </p>
            <p className="text-2xl font-semibold leading-none tracking-tight text-white">1987</p>
            <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
              {isAr ? '+40 عاماً' : '40+ Years'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}