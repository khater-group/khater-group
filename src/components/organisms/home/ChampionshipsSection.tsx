'use client';

import type { StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import defaultChampionshipsBg from '@/assets/championships/championships-khater.png';
import bbLogo from '@/assets/championships/logos/bb.png';
import cibLogo from '@/assets/championships/logos/cib.jpg';
import psaLogo from '@/assets/championships/logos/psa.png';
import wadiDeglaLogo from '@/assets/championships/logos/wadi_degla.png';
import wingedSolarLogo from '@/assets/championships/logos/winged-solar.webp';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc, type AssetSource } from '@/lib/assets';

const SLIDE_INTERVAL_MS = 3000;

export interface ChampionshipItem {
  id: string;
  name: string;
  year: string;
  logo: StaticImageData | string;
  darkSurface?: boolean;
}

const DEFAULT_CHAMPIONSHIP_ITEMS: ChampionshipItem[] = [
  { id: 'psa', name: 'PSA Squash Tour', year: '2025', logo: psaLogo },
  { id: 'cib', name: 'CIB Squash Open', year: '2024', logo: cibLogo, darkSurface: true },
  { id: 'egyptian-open', name: 'Egyptian Open', year: '2024', logo: wingedSolarLogo },
  { id: 'wadi-degla', name: 'Wadi Degla Open', year: '2023', logo: wadiDeglaLogo },
  { id: 'black-ball', name: 'Black Ball Squash Open', year: '2023', logo: bbLogo },
];

interface ChampionshipsSectionProps {
  backgroundImage?: AssetSource;
  championships?: ChampionshipItem[];
}

export default function ChampionshipsSection({
  backgroundImage = defaultChampionshipsBg,
  championships,
}: ChampionshipsSectionProps) {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const items = championships && championships.length > 0 ? championships : DEFAULT_CHAMPIONSHIP_ITEMS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const total = items.length;
  const safeIndex = activeIndex % total;
  const activeChampionship = items[safeIndex];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + total) % total);
    },
    [total]
  );

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % total);
  }, [total]);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index - 1 + total) % total);
  }, [total]);

  return (
    <section
      id="championships"
      aria-labelledby="championships-heading"
      className="relative isolate h-[80svh] min-h-[420px] overflow-hidden border-b border-black/10 bg-[#f2f2f2] px-6 pt-10 pb-6 text-brand-black md:px-12 md:pt-14 md:pb-8 lg:px-20"
    >
      <style>{`
        @keyframes champ-progress { from { width: 0% } to { width: 100% } }
        @media (prefers-reduced-motion: reduce) { .champ-fill { animation: none !important; width: 100% !important; } }
      `}</style>
      {/* Background court artwork anchored to bottom so racket & Khater K ball remain clearly framed */}
      <img
        src={resolveAssetSrc(backgroundImage)}
        alt="Squash racket and Khater K ball on championship court surface"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[72%_bottom] md:object-bottom"
      />

      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-between">
        <div className="pt-2 text-start md:pt-4">
          <h2
            id="championships-heading"
            className="text-3xl font-light tracking-tight text-black sm:text-4xl md:text-5xl"
          >
            {t.egHome.championshipsHeading}
          </h2>
        </div>

        <div
          className="mt-auto w-full max-w-[1040px] self-center"
          role="region"
          aria-label="Championship highlights"
          aria-roledescription="carousel"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-charcoal rtl:tracking-normal md:text-xs">
            <span>{t.egHome.championshipsHighlights}</span>
            <span className="font-mono tabular-nums text-brand-black">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/88 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.1)] backdrop-blur-xl md:rounded-3xl md:p-6">
            <div className="grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 md:grid-cols-[56px_minmax(0,1fr)_56px] md:gap-5">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous championship"
                className="grid h-11 w-11 place-items-center rounded-full border border-black/15 text-brand-black transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:h-14 md:w-14"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5 rtl:rotate-180" />
              </button>

              <div
                key={activeChampionship.id}
                className="flex min-w-0 touch-pan-y items-center justify-center gap-4 py-2 motion-safe:animate-[fade-in_350ms_ease-out] md:gap-7"
                role="group"
                aria-roledescription="slide"
                aria-label={`${activeChampionship.name}, ${activeChampionship.year} — ${safeIndex + 1} of ${total}`}
                aria-live="polite"
                aria-atomic="true"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    showNext();
                  }
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    showPrevious();
                  }
                }}
                onPointerDown={(event) => {
                  swipeStartX.current = event.clientX;
                }}
                onPointerUp={(event) => {
                  if (swipeStartX.current === null) return;
                  const distance = event.clientX - swipeStartX.current;
                  swipeStartX.current = null;
                  if (Math.abs(distance) > 48) {
                    if (distance < 0) showNext();
                    else showPrevious();
                  }
                }}
                onPointerCancel={() => {
                  swipeStartX.current = null;
                }}
              >
                <div
                  className={`grid h-[68px] w-[84px] shrink-0 place-items-center overflow-hidden rounded-xl border p-1.5 md:h-[84px] md:w-[112px] md:p-2 ${
                    activeChampionship.darkSurface
                      ? 'border-black bg-black'
                      : 'border-black/10 bg-white'
                  }`}
                >
                  <img
                    src={resolveAssetSrc(activeChampionship.logo)}
                    alt={`${activeChampionship.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-charcoal rtl:tracking-normal md:text-xs">
                    {t.egHome.championshipsLabel}
                  </p>
                  <h3 className="truncate text-lg font-medium leading-tight tracking-[-0.03em] text-brand-black md:text-3xl">
                    {activeChampionship.name}
                  </h3>
                  <p className="mt-1 font-mono text-sm font-light tracking-[0.14em] text-brand-charcoal tabular-nums md:text-base">
                    {activeChampionship.year}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next championship"
                className="grid h-11 w-11 place-items-center rounded-full border border-black/15 text-brand-black transition-colors hover:border-black hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:h-14 md:w-14"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>

            <div
              className="mt-5 flex items-center justify-center gap-2 md:mt-6 md:gap-3"
              role="group"
              aria-label="Choose a championship"
            >
              {items.map((championship, index) => {
                const isActive = index === safeIndex;
                return (
                  <button
                    key={championship.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show ${championship.name}, ${championship.year}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black ${
                      isActive
                        ? 'w-12 bg-brand-silver/45 md:w-16'
                        : 'w-4 bg-brand-silver/70 hover:bg-brand-charcoal md:w-6'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={safeIndex}
                        aria-hidden="true"
                        onAnimationEnd={showNext}
                        className="champ-fill absolute inset-y-0 start-0 block rounded-full bg-brand-black"
                        style={{
                          animation: `champ-progress ${SLIDE_INTERVAL_MS}ms linear forwards`,
                          animationPlayState: isPaused ? 'paused' : 'running',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
