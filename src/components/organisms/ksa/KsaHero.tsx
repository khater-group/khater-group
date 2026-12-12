'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from 'react';
import { gsap } from 'gsap';
import sportImg from '@/assets/hero/khater-sport.jpg';
import passionImg from '@/assets/ksa/khater-sport_1.png';
import qualityImg from '@/assets/ksa/khater-sport_2.png';
import sportsMarkMain from '@/assets/logos/khater-sports-main.png';
import sportsMarkTriangle from '@/assets/logos/khater-sports-triangle.png';
import Container from '@/components/atoms/Container';
import { resolveAssetSrc, type AssetSource } from '@/lib/assets';

const SLIDE_DURATION_MS = 6000;
const TRANSITION_COOLDOWN = 1250;

interface KsaSlide {
  id: string;
  code: string;
  title: string;
  standard: string;
  src: AssetSource;
}

const slides: KsaSlide[] = [
  {
    id: 'stadiums',
    code: '01',
    title: 'Stadiums & Turf',
    standard: 'FIFA Quality Pro',
    src: sportImg,
  },
  {
    id: 'tracks',
    code: '02',
    title: 'Athletics Tracks',
    standard: 'World Athletics',
    src: passionImg,
  },
  {
    id: 'courts',
    code: '03',
    title: 'Championship Courts',
    standard: 'WSF · ITF · FIBA',
    src: qualityImg,
  },
];

const wrapIndex = (index: number) => (index + slides.length) % slides.length;

export default function KsaHero() {
  const [active, setActive] = useState(0);
  const [sessionKey, setSessionKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const sportsMarkMainRef = useRef<HTMLImageElement | null>(null);
  const sportsMarkTriangleRef = useRef<HTMLImageElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const lastActiveRef = useRef<number | null>(null);
  const lastActionAtRef = useRef(-TRANSITION_COOLDOWN);
  const isTransitioningRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const resetHeroToInitial = useCallback((targetIndex = 0) => {
    activeTimelineRef.current?.kill();
    activeTimelineRef.current = null;

    const allTargets = [
      ...imageRefs.current,
      sportsMarkMainRef.current,
      sportsMarkTriangleRef.current,
    ].filter(Boolean);
    if (allTargets.length > 0) {
      gsap.killTweensOf(allTargets);
    }

    gsap.set(imageRefs.current.filter(Boolean), { autoAlpha: 0, scale: 1.035 });
    const targetImg = imageRefs.current[targetIndex];
    if (targetImg) {
      gsap.set(targetImg, { autoAlpha: 1, scale: 1 });
    }
    if (sportsMarkMainRef.current) {
      gsap.set(sportsMarkMainRef.current, {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        transformOrigin: '39% 49%',
      });
    }
    if (sportsMarkTriangleRef.current) {
      gsap.set(sportsMarkTriangleRef.current, { autoAlpha: 1, scale: 1, rotation: 0 });
    }

    lastActiveRef.current = null;
    isTransitioningRef.current = false;
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        resetHeroToInitial(0);
        return;
      }
      resetHeroToInitial(0);
      setActive(0);
      setSessionKey((k) => k + 1);
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      resetHeroToInitial(0);
      setActive(0);
      setSessionKey((k) => k + 1);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [resetHeroToInitial]);

  useLayoutEffect(() => {
    const previousIndex = lastActiveRef.current;
    const currentImage = previousIndex === null ? null : imageRefs.current[previousIndex];
    const nextImage = imageRefs.current[active];
    const centerMain = sportsMarkMainRef.current;
    const centerTriangle = sportsMarkTriangleRef.current;

    if (!nextImage || !centerMain || !centerTriangle) return undefined;

    if (previousIndex === null) {
      activeTimelineRef.current?.kill();
      activeTimelineRef.current = null;

      gsap.set(imageRefs.current.filter(Boolean), { autoAlpha: 0, scale: 1.035 });
      gsap.set(nextImage, { autoAlpha: 1, scale: 1 });
      gsap.set(centerMain, {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        transformOrigin: '39% 49%',
      });
      gsap.set(centerTriangle, { autoAlpha: 1, scale: 1, rotation: 0 });

      lastActiveRef.current = active;
      isTransitioningRef.current = false;
      return undefined;
    }

    if (!currentImage || currentImage === nextImage) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    activeTimelineRef.current?.kill();
    activeTimelineRef.current = null;

    gsap.killTweensOf([currentImage, nextImage, centerMain, centerTriangle].filter(Boolean));
    gsap.set(nextImage, { autoAlpha: 0, scale: reduceMotion ? 1 : 1.035 });
    gsap.set(centerMain, { autoAlpha: 1, scale: 1, rotation: 0, transformOrigin: '39% 49%' });
    gsap.set(centerTriangle, { autoAlpha: 1, scale: 1 });

    const timeline = gsap.timeline({
      defaults: { overwrite: 'auto' },
      onComplete: () => {
        gsap.set(centerMain, { rotation: 0, scale: 1 });
        lastActiveRef.current = active;
        isTransitioningRef.current = false;
      },
    });
    activeTimelineRef.current = timeline;
    isTransitioningRef.current = true;

    if (reduceMotion) {
      timeline
        .to(currentImage, { autoAlpha: 0, duration: 0.25, ease: 'power1.out' }, 0)
        .to(nextImage, { autoAlpha: 1, duration: 0.4, ease: 'power1.out' }, 0.12);
    } else {
      timeline
        .to(
          centerMain,
          {
            scale: 17,
            rotation: 360,
            duration: 0.95,
            transformOrigin: '39% 49%',
            ease: 'power3.in',
          },
          0
        )
        .to(centerTriangle, { autoAlpha: 0.12, duration: 0.4, ease: 'power2.in' }, 0.08)
        .to(currentImage, { autoAlpha: 0, duration: 0.72, ease: 'power1.inOut' }, 0)
        .to(nextImage, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.2)
        .to(
          centerMain,
          {
            scale: 1,
            rotation: 360,
            duration: 1.05,
            transformOrigin: '39% 49%',
            ease: 'power3.out',
          },
          0.85
        )
        .to(centerTriangle, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }, 1.35);
    }

    lastActiveRef.current = active;
    return () => {
      timeline.kill();
    };
  }, [active, sessionKey]);

  useEffect(
    () => () => {
      activeTimelineRef.current?.kill();
    },
    []
  );

  const selectSlide = useCallback(
    (targetIndex: number) => {
      const now = performance.now();
      if (
        targetIndex === active ||
        isTransitioningRef.current ||
        now - lastActionAtRef.current < TRANSITION_COOLDOWN
      ) {
        return;
      }
      lastActionAtRef.current = now;
      setActive(targetIndex);
    },
    [active]
  );

  const advanceSlide = useCallback(() => {
    setActive((current) => wrapIndex(current + 1));
  }, []);

  const moveSlide = (direction: number) => {
    selectSlide(wrapIndex(active + direction));
  };

  const scrollToOverview = () => {
    document.getElementById('ksa-overview')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const startY = touchStartYRef.current;
    const endY = event.changedTouches[0]?.clientY;
    if (startY === null || endY === undefined || Math.abs(startY - endY) < 48) return;
    moveSlide(startY > endY ? 1 : -1);
    touchStartYRef.current = null;
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') moveSlide(1);
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') moveSlide(-1);
  };

  return (
    <section
      aria-label="Khater Sports Saudi Arabia hero"
      className="relative isolate h-svh min-h-[720px] overflow-hidden bg-brand-black text-white outline-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <style>{`
        @keyframes ksa-bar-fill { from { width: 0%; } to { width: 100%; } }
        @media (prefers-reduced-motion: reduce) {
          .ksa-bar-fill { animation: none !important; width: 100% !important; }
        }
      `}</style>

      {/* Full-bleed background imagery */}
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={slide.id}
            ref={(element) => {
              imageRefs.current[index] = element;
            }}
            src={resolveAssetSrc(slide.src)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ))}
      </div>

      {/* Atmospheric scrims matching Egypt Hero */}
      <div className="absolute inset-0 -z-10 bg-black/45" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.65)_0%,transparent_30%,transparent_55%,rgba(0,0,0,0.75)_100%)]"
        aria-hidden="true"
      />

      {/* Exact Egypt Hero Position & Animation + Balanced Khater Sports Mark & Slogan */}
      <div className="absolute inset-x-0 top-[27svh] z-0 flex flex-col items-center px-6 text-center md:top-[32svh]">
        <div
          className="relative h-[clamp(64px,6.3vw,128px)] w-[clamp(56px,5.5vw,112px)]"
          aria-label="Khater Sports monogram"
          role="img"
        >
          <img
            ref={sportsMarkMainRef}
            src={resolveAssetSrc(sportsMarkMain)}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            style={{ transformOrigin: '39% 49%', willChange: 'transform, opacity' }}
          />
          <img
            ref={sportsMarkTriangleRef}
            src={resolveAssetSrc(sportsMarkTriangle)}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            style={{ willChange: 'opacity' }}
          />
        </div>

        <h1 className="mt-[1.4vw] text-[clamp(34px,3.7vw,76px)] font-semibold leading-none tracking-[-0.04em]">
          Khater Sports
        </h1>

        <p className="mt-[2.4vw] max-w-[90vw] text-[clamp(10px,1.1vw,22px)] font-medium uppercase tracking-[0.36em] text-white/85 md:mt-[2.6vw]">
          Saudi Arabia. Championship Sports Venues.
        </p>
      </div>

      {/* Scroll Down Chevron */}
      <div className="absolute inset-x-0 bottom-[16svh] z-10 flex justify-center md:bottom-[17svh]">
        <button
          type="button"
          onClick={scrollToOverview}
          aria-label="Scroll to KSA overview"
          className="text-white/85 transition-transform duration-300 hover:translate-y-1 hover:text-white"
        >
          <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden="true">
            <path
              d="M1 1l17 17L35 1"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Bottom 3-Section Progressive Bar */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 border-t border-white/15 bg-black/45 backdrop-blur-md"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsPaused(false);
          }
        }}
      >
        <Container className="px-0 sm:px-6">
          <nav
            aria-label="Khater Sports KSA specialties"
            className="grid grid-cols-3 divide-x divide-white/15"
          >
            {slides.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative flex flex-col items-start px-4 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
                    isActive
                      ? 'bg-white/[0.06] text-white'
                      : 'text-white/55 hover:bg-white/[0.03] hover:text-white/85'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-transparent"
                  >
                    {isActive && (
                      <span
                        key={`${active}-${sessionKey}`}
                        onAnimationEnd={advanceSlide}
                        className="ksa-bar-fill block h-full bg-sports-light"
                        style={{
                          animation: `ksa-bar-fill ${SLIDE_DURATION_MS}ms linear forwards`,
                          animationPlayState: isPaused ? 'paused' : 'running',
                        }}
                      />
                    )}
                  </span>

                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-white/45 group-hover:text-white/70">
                    {slide.code}
                  </span>
                  <span className="mt-1 text-xs font-semibold tracking-tight sm:text-sm md:text-base">
                    {slide.title}
                  </span>
                  <span className="mt-0.5 hidden text-[11px] font-light tracking-wide text-white/60 sm:block">
                    {slide.standard}
                  </span>
                </button>
              );
            })}
          </nav>
        </Container>
      </div>
    </section>
  );
}
