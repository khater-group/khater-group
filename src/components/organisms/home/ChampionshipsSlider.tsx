'use client';

import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type {
  ChampionshipEmblemId,
  ChampionshipLogoItem,
} from '@/constants/championshipsData';

const STEP_INTERVAL_MS = 3200;

function ChampionshipEmblem({ id }: { id: ChampionshipEmblemId }) {
  switch (id) {
    case 'psa':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <circle cx="38" cy="10" r="3.5" fill="currentColor" />
          <path
            d="M20 33l7-11 7 3 8 8M27 22l5-8 8 1 6-6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="8" r="2.2" fill="#DE1F26" />
          <ellipse
            cx="15"
            cy="14"
            rx="4.5"
            ry="6.5"
            transform="rotate(-30 15 14)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M18 19l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'cib':
      return (
        <svg viewBox="0 0 88 40" fill="none" aria-hidden="true" className="h-8 w-auto">
          <rect x="6" y="7" width="76" height="26" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="24" cy="20" r="7.5" stroke="currentColor" strokeWidth="2" />
          <path d="M24 12.5v15M17.5 20h13" stroke="currentColor" strokeWidth="1.2" />
          <text
            x="40"
            y="25.5"
            fill="currentColor"
            fontSize="15"
            fontWeight="800"
            letterSpacing="1.5"
            style={{ fontFamily: 'inherit' }}
          >
            CIB
          </text>
        </svg>
      );

    case 'egyptian-open':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <path
            d="M12 33L32 7l20 26H12z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M32 7l5 26M19 24h26M24 17h16" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="46" cy="11" r="2.5" fill="#DE1F26" />
        </svg>
      );

    case 'wadi-degla':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <path
            d="M20 7h24v14c0 7.5-12 13-12 13s-12-5.5-12-13V7z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26 24c1.5-4 4-6.5 6-10 2 3.5 4.5 6 6 10M29 19h6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="12.5" r="1.6" fill="#DE1F26" />
        </svg>
      );

    case 'black-ball':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <circle cx="32" cy="20" r="12" fill="currentColor" />
          <path
            d="M22.5 14.5c4.5 4.5 14.5 4.5 19 0"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="29" cy="22" r="2" fill="#DE1F26" />
        </svg>
      );

    case 'el-gouna':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <circle cx="32" cy="15" r="7" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 28c5-3.5 10-3.5 15 0s10 3.5 15 0 7-3.5 10 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M16 33c4.5-2.5 9.5-2.5 14 0s9.5 2.5 14 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'fiba':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <circle cx="32" cy="20" r="12" stroke="currentColor" strokeWidth="2" />
          <path
            d="M20 20h24M32 8v24M23.5 11.5c3.5 4.5 3.5 12.5 0 17M40.5 11.5c-3.5 4.5-3.5 12.5 0 17"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'fih':
      return (
        <svg viewBox="0 0 64 40" fill="none" aria-hidden="true" className="h-9 w-auto">
          <rect x="12" y="10" width="40" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M32 10v20M18 16v8M46 16v8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function ChampionshipsSlider({
  items,
}: {
  items: ChampionshipLogoItem[];
}) {
  const total = items.length;
  const loopItems = [...items, ...items];

  const [step, setStep] = useState(0);
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  const next = useCallback(() => {
    setInstant(false);
    setStep((prev) => (prev >= total ? 0 : prev + 1));
  }, [total]);

  const prev = useCallback(() => {
    if (step <= 0) {
      setInstant(true);
      setStep(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setInstant(false);
          setStep(total - 1);
        });
      });
      return;
    }
    setInstant(false);
    setStep((s) => s - 1);
  }, [step, total]);

  useEffect(() => {
    if (paused || reduced || total <= 1) return undefined;
    const timer = window.setInterval(next, STEP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduced, total, next]);

  const handleTransitionEnd = () => {
    if (step >= total) {
      setInstant(true);
      setStep(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setInstant(false);
        });
      });
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Controls Bar */}
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-brand-charcoal uppercase">
          Featured Tournaments
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous championship"
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 bg-white/80 text-brand-black backdrop-blur-sm transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next championship"
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 bg-white/80 text-brand-black backdrop-blur-sm transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="overflow-hidden border-t border-black/10 pt-5">
        <ul
          aria-live="off"
          onTransitionEnd={handleTransitionEnd}
          className={`flex [--slot-w:50%] sm:[--slot-w:33.3333%] lg:[--slot-w:20%] ${
            instant || reduced
              ? 'transition-none'
              : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
          }`}
          style={
            {
              transform: `translate3d(calc(-${step} * var(--slot-w)), 0, 0)`,
            } as CSSProperties
          }
        >
          {loopItems.map((item, idx) => {
            const isDuplicate = idx >= total;
            return (
              <li
                key={`${item.id}-${idx}`}
                aria-hidden={isDuplicate || undefined}
                className="group w-1/2 shrink-0 border-r border-black/15 px-4 py-2 text-center sm:w-1/3 lg:w-1/5"
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-10 items-center justify-center text-brand-black transition-transform duration-300 group-hover:-translate-y-0.5">
                    <ChampionshipEmblem id={item.id} />
                  </div>
                  <p className="mt-3 text-sm font-medium leading-tight tracking-tight text-brand-black">
                    {item.name}
                  </p>
                  <span className="mt-1 font-mono text-xs font-light tracking-wider text-brand-charcoal tabular-nums">
                    {item.year}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}





















// import Link from 'next/link';
// import { ArrowUpRight, MapPin, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import SafeImage from '@/components/atoms/SafeImage';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// function FlagshipChampionshipCard({ item }: { item: ChampionshipItem }) {
//   const color = DIVISION_COLORS[item.division];

//   return (
//     <article className="group relative flex min-h-[420px] w-full flex-col justify-end overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-[#0a0a0a] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] lg:h-full">
//       <SafeImage
//         src={item.image}
//         alt={item.title}
//         loading="lazy"
//         decoding="async"
//         className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//       />

//       {/* PageBanner-inspired dark scrims; fade gently on hover */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.86)_0%,rgba(0,0,0,0.48)_55%,rgba(0,0,0,0.18)_100%)] transition-opacity duration-500 group-hover:opacity-45"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_32%,rgba(0,0,0,0.92)_100%)]"
//       />

//       {/* Top Badges */}
//       <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-6">
//         <span
//           className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-md"
//           style={{
//             backgroundColor: `${color.c1}e0`,
//             border: `1px solid ${color.c2}99`,
//           }}
//         >
//           <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//           {item.divisionLabel}
//         </span>

//         <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
//           <Trophy className="h-3 w-3 text-amber-400" aria-hidden="true" />
//           {item.federation}
//         </span>
//       </div>

//       {/* Bottom Copy */}
//       <div className="relative z-10 p-6 sm:p-8">
//         <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-white/75 uppercase">
//           <MapPin className="h-3.5 w-3.5 text-white/75" aria-hidden="true" />
//           {item.venue}
//         </p>

//         <h3 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
//           {item.title}
//         </h3>

//         <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
//           {item.summary}
//         </p>

//         <div className="mt-5 flex flex-wrap gap-2">
//           {item.specs.map((spec) => (
//             <span
//               key={spec}
//               className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm"
//             >
//               {spec}
//             </span>
//           ))}
//         </div>
//       </div>
//     </article>
//   );
// }

// function ChampionshipMiniCard({ item }: { item: ChampionshipItem }) {
//   const color = DIVISION_COLORS[item.division];

//   return (
//     <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-black/10 border-b-[3px] border-b-[#050505] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)]">
//       <div className="relative h-40 w-full overflow-hidden bg-neutral-900">
//         <SafeImage
//           src={item.image}
//           alt={item.title}
//           loading="lazy"
//           decoding="async"
//           className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//         />

//         {/* PageBanner-style dark scrim that lifts cleanly on hover */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,transparent_40%,rgba(0,0,0,0.72)_100%)] transition-opacity duration-500 group-hover:opacity-25"
//         />

//         <span
//           className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md"
//           style={{
//             backgroundColor: `${color.c1}dd`,
//             border: `1px solid ${color.c2}99`,
//           }}
//         >
//           <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//           {item.divisionLabel}
//         </span>

//         <span className="absolute right-3 bottom-2.5 font-mono text-[10px] font-semibold tracking-wider text-white/90 uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
//           {item.federation}
//         </span>
//       </div>

//       <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
//         <div>
//           <h3 className="font-heading text-base font-bold leading-snug text-black">
//             {item.title}
//           </h3>
//           <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600">
//             {item.summary}
//           </p>
//         </div>

//         <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-black/8 pt-2.5 text-[11px] font-medium text-neutral-500">
//           <span className="inline-flex min-w-0 items-center gap-1">
//             <MapPin className="h-3.5 w-3.5 shrink-0 text-[#050505]" aria-hidden="true" />
//             <span className="truncate">{item.venue}</span>
//           </span>
//           <span className="shrink-0 font-mono text-[10px] text-neutral-400">
//             {item.specs[0]}
//           </span>
//         </div>
//       </div>
//     </article>
//   );
// }

// export default function ChampionshipsSection() {
//   const featured = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
//   const secondary = CHAMPIONSHIPS_DATA.filter((c) => c.id !== featured.id);

//   return (
//     <section
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-[#f6f6f7] py-16 text-black md:py-24"
//     >
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-black/60 uppercase">
//                 <Trophy className="h-3.5 w-3.5 text-[#A11D21]" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for{' '}
//                 <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey
//                 pitches and Olympic aquatic venues—our installations power official national and
//                 international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <Link
//               href="/projects"
//               className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-black uppercase shadow-sm transition-all hover:border-black hover:bg-black hover:text-white"
//             >
//               Explore All Venues
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//             </Link>
//           </InViewReveal>
//         </div>

//         <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12">
//           <InViewReveal delay={150} className="flex lg:col-span-6">
//             <FlagshipChampionshipCard item={featured} />
//           </InViewReveal>

//           <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
//             {secondary.map((item, idx) => (
//               <InViewReveal key={item.id} delay={200 + idx * 80} className="flex">
//                 <ChampionshipMiniCard item={item} />
//               </InViewReveal>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }












// 'use client';

// import { useEffect, useState, type CSSProperties } from 'react';
// import Link from 'next/link';
// import { ArrowUpRight, MapPin, Pause, Play, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import SafeImage from '@/components/atoms/SafeImage';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// /*
//   Fixture board: the championships are listed like a tournament schedule.
//   One row is open at a time (4s each, a line fills along the row), and the stage on the
//   right shows the open one: a line drawing of its sport, with the photo on top when it loads.
// */

// const SLIDE_MS = 4000;

// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// /* line drawings, 240x150 box */
// const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
// const C = (cx: number, cy: number, r: number) =>
//   `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
// const WAVE = (y: number) => `M20 ${y}Q50 ${y - 12} 80 ${y}T140 ${y}T200 ${y}`;

// const DRAWINGS: Record<ClientDivisionKey, string[]> = {
//   sports: [R(10, 10, 220, 130), 'M120 10V140', C(120, 75, 24), R(10, 45, 38, 60), R(192, 45, 38, 60), R(10, 60, 16, 30), R(214, 60, 16, 30)],
//   aquatics: [R(10, 20, 220, 110), 'M10 47H230', 'M10 75H230', 'M10 103H230', 'M40 20V130', 'M200 20V130', WAVE(142)],
//   play: ['M120 10L228 140H12Z', 'M120 10L66 140', 'M120 10V140', 'M120 10L174 140', 'M77 60H163', 'M45 100H195'],
//   scapes: ['M10 140H230', 'M10 140Q70 70 120 105T200 80Q222 80 230 100V140', C(64, 50, 22), 'M64 72V110', C(176, 40, 14), 'M176 54V86'],
//   tech: [R(24, 14, 192, 96), 'M120 110V132', 'M76 132H164', 'M52 40H92V62H52V84H92', 'M132 40V84', 'M156 48H190', 'M156 76H190'],
// };

// const CSS = `
// @keyframes cw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// @keyframes cw-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
// @keyframes cw-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
// .cw-fill{transform-origin:left;animation:cw-fill var(--cw-ms,4000ms) linear forwards}
// .cw-line{stroke-dasharray:1;stroke-dashoffset:1;animation:cw-draw 1.2s cubic-bezier(.4,0,.2,1) forwards}
// .cw-in{animation:cw-in .5s ease-out both}
// @media (prefers-reduced-motion:reduce){.cw-line{animation:none;stroke-dashoffset:0}.cw-in{animation:none}}
// `;

// function Stage({ item }: { item: ChampionshipItem }) {
//   const color = DIVISION_COLORS[item.division];
//   return (
//     <div
//       key={item.id}
//       className="relative isolate flex h-[300px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-white p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] sm:p-6 lg:h-full lg:min-h-[440px]"
//       style={{ backgroundImage: `radial-gradient(circle at 85% 90%, ${color.c2}26, transparent 60%)` }}
//     >
//       {/* Federation watermark */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute -bottom-[0.14em] left-3 -z-0 select-none whitespace-nowrap text-[clamp(72px,12vw,150px)] font-black leading-none tracking-[-0.05em] text-transparent"
//         style={{ WebkitTextStroke: `2px ${color.c2}2e` }}
//       >
//         {item.federation}
//       </span>

//       {/* Line drawing of the sport */}
//       <svg
//         viewBox="0 0 240 150"
//         aria-hidden="true"
//         className="pointer-events-none absolute right-4 top-[44%] h-[46%] w-auto -translate-y-1/2 sm:right-8 sm:h-[52%] lg:top-1/2 lg:h-[58%]"
//         fill="none"
//         stroke={color.c2}
//         strokeWidth="2.4"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       >
//         {DRAWINGS[item.division].map((d, i) => (
//           <path key={i} d={d} pathLength={1} className="cw-line" style={{ animationDelay: `${i * 0.08}s` }} />
//         ))}
//       </svg>

//       {/* Photo sits on top when it loads */}
//       <SafeImage
//         src={item.image}
//         alt={item.title}
//         loading="lazy"
//         decoding="async"
//         className="cw-in absolute inset-0 -z-10 h-full w-full object-cover opacity-0"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/75 to-white/30"
//       />

//       <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
//         <span
//           className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
//           style={{ backgroundColor: color.c1, border: `1px solid ${color.c2}99` }}
//         >
//           <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//           {item.divisionLabel}
//         </span>
//         <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-black backdrop-blur-sm">
//           <Trophy className="h-3 w-3 text-amber-500" aria-hidden="true" />
//           {item.federation}
//         </span>
//       </div>

//       <div className="cw-in relative z-10 max-w-[70%]">
//         <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-black/60">
//           <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
//           {item.venue}
//         </p>
//         <p className="mt-1 font-heading text-2xl font-bold leading-tight tracking-tight text-black sm:text-3xl">
//           {item.title}
//         </p>
//       </div>
//     </div>
//   );
// }

// export default function ChampionshipsSection() {
//   const featured = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
//   const items = [featured, ...CHAMPIONSHIPS_DATA.filter((c) => c.id !== featured.id)];

//   const [active, setActive] = useState(0);
//   const [hold, setHold] = useState(false); // pointer or focus is on the list
//   const [paused, setPaused] = useState(false); // pause button
//   const [reduced, setReduced] = useState(false);

//   useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     setReduced(mq.matches);
//     const on = (e: MediaQueryListEvent) => setReduced(e.matches);
//     mq.addEventListener('change', on);
//     return () => mq.removeEventListener('change', on);
//   }, []);

//   const stopped = hold || paused || reduced;
//   const next = () => setActive((i) => (i + 1) % items.length);

//   return (
//     <section
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-[#f6f6f7] py-14 text-black md:py-20"
//     >
//       <style>{CSS}</style>
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
//                 <Trophy className="h-3.5 w-3.5 text-[#A11D21]" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey pitches and Olympic
//                 aquatic venues—our installations power official national and international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <Link
//               href="/projects"
//               className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black shadow-sm transition-all hover:border-black hover:bg-black hover:text-white"
//             >
//               Explore All Venues
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </InViewReveal>
//         </div>

//         <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-12 lg:gap-6">
//           {/* Stage */}
//           <div className="min-w-0 lg:order-2 lg:col-span-7">
//             <Stage item={items[active]} />
//           </div>

//           {/* Fixture list */}
//           <div
//             className="min-w-0 lg:order-1 lg:col-span-5"
//             onMouseEnter={() => setHold(true)}
//             onMouseLeave={() => setHold(false)}
//             onFocus={() => setHold(true)}
//             onBlur={() => setHold(false)}
//           >
//             <ul className="divide-y divide-black/10 overflow-hidden rounded-[22px] border border-black/10 bg-white">
//               {items.map((item, i) => {
//                 const color = DIVISION_COLORS[item.division];
//                 const open = i === active;
//                 return (
//                   <li key={item.id} className="relative">
//                     <button
//                       type="button"
//                       onClick={() => setActive(i)}
//                       aria-expanded={open}
//                       className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black sm:px-5"
//                     >
//                       <span
//                         className="w-[68px] shrink-0 rounded-md px-1.5 py-1 text-center font-mono text-[10px] font-bold uppercase tracking-wider"
//                         style={{
//                           color: open ? '#fff' : color.c1,
//                           backgroundColor: open ? color.c1 : `${color.c2}1f`,
//                         }}
//                       >
//                         {item.federation}
//                       </span>
//                       <span className="min-w-0 flex-1">
//                         <span
//                           className={`block truncate font-heading text-[15px] leading-snug text-black ${
//                             open ? 'font-bold' : 'font-semibold text-black/75'
//                           }`}
//                         >
//                           {item.title}
//                         </span>
//                         <span className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
//                           <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
//                           <span className="truncate">{item.venue}</span>
//                         </span>
//                       </span>
//                       <ArrowUpRight
//                         className={`h-4 w-4 shrink-0 transition-all duration-300 ${
//                           open ? 'text-black' : 'text-black/25'
//                         }`}
//                         aria-hidden="true"
//                       />
//                     </button>

//                     {/* Details open under the active row */}
//                     <div
//                       className={`grid transition-[grid-template-rows] duration-500 ease-out ${
//                         open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
//                       }`}
//                     >
//                       <div className="overflow-hidden">
//                         <div className="px-4 pb-4 sm:px-5">
//                           <p className="line-clamp-3 pl-[80px] text-xs leading-relaxed text-neutral-600">
//                             {item.summary}
//                           </p>
//                           <div className="mt-3 flex flex-wrap gap-1.5 pl-[80px]">
//                             {item.specs.slice(0, 3).map((spec) => (
//                               <span
//                                 key={spec}
//                                 className="rounded-full border border-black/10 bg-neutral-50 px-2.5 py-0.5 text-[10px] font-medium text-neutral-700"
//                               >
//                                 {spec}
//                               </span>
//                             ))}
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Progress line, advances to the next row when it fills */}
//                     {open && (
//                       <span
//                         aria-hidden="true"
//                         className="absolute inset-x-0 bottom-0 block h-[3px] bg-black/5"
//                       >
//                         <span
//                           key={`${active}-${reduced}`}
//                           className="cw-fill block h-full"
//                           style={
//                             {
//                               backgroundColor: color.c2,
//                               '--cw-ms': `${SLIDE_MS}ms`,
//                               animationPlayState: stopped ? 'paused' : 'running',
//                               ...(reduced ? { animation: 'none', transform: 'scaleX(1)' } : null),
//                             } as CSSProperties
//                           }
//                           onAnimationEnd={next}
//                         />
//                       </span>
//                     )}
//                   </li>
//                 );
//               })}
//             </ul>

//             <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-500">
//               <span className="font-mono tracking-wider">
//                 {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setPaused((p) => !p)}
//                 aria-pressed={paused}
//                 aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
//               >
//                 {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
//                 {paused ? 'Play' : 'Pause'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }
















// 'use client';

// import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
// import Link from 'next/link';
// import { ArrowUpRight, Pause, Play, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// /*
//   Fixtures board: the championships are shown on a split-flap departure board.
//   Federation and venue flip into place letter by letter, the active row opens to show
//   the details, and every 4s the board moves to the next fixture. No photos needed.
// */

// const SLIDE_MS = 4000;
// const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// const CSS = `
// @keyframes cw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// .cw-fill{transform-origin:left;animation:cw-fill var(--cw-ms,4000ms) linear forwards}
// .cw-flap{position:relative;display:inline-grid;place-items:center;border-radius:3px;
//   background:linear-gradient(#232323 0 50%,#161616 50% 100%);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
//   font-weight:700;line-height:1;font-variant-numeric:tabular-nums;box-shadow:inset 0 0 0 1px rgba(255,255,255,.04)}
// .cw-flap::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.85);box-shadow:0 1px 0 rgba(255,255,255,.05)}
// `;

// /* One word on the board. Changing `run` makes the letters flip into place. */
// function Flaps({ text, len, run, hot }: { text: string; len: number; run: number; hot: boolean }) {
//   const target = useMemo(() => text.toUpperCase().slice(0, len).padEnd(len, ' ').split(''), [text, len]);
//   const [chars, setChars] = useState<string[]>(target);

//   useEffect(() => {
//     setChars(target);
//     if (run === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
//     let tick = 0;
//     const id = window.setInterval(() => {
//       tick += 1;
//       setChars(
//         target.map((c, i) =>
//           c === ' ' || tick >= i * 2 + 6 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
//         ),
//       );
//       if (tick > len * 2 + 8) window.clearInterval(id);
//     }, 45);
//     return () => window.clearInterval(id);
//   }, [target, run, len]);

//   return (
//     <span className="inline-flex gap-[2px]" aria-label={text}>
//       {chars.map((c, i) => (
//         <span
//           key={i}
//           aria-hidden="true"
//           className={`cw-flap h-5 w-[13px] text-[11px] transition-colors duration-300 sm:h-7 sm:w-[19px] sm:text-[15px] ${
//             hot ? 'text-amber-300' : 'text-white/75'
//           } ${c === ' ' ? 'opacity-40' : ''}`}
//         >
//           {c === ' ' ? '' : c}
//         </span>
//       ))}
//     </span>
//   );
// }

// export default function ChampionshipsSection() {
//   const featured = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
//   const items: ChampionshipItem[] = [featured, ...CHAMPIONSHIPS_DATA.filter((c) => c.id !== featured.id)];
//   const fedLen = Math.min(16, Math.max(...items.map((i) => i.federation.length)));
//   const venueLen = Math.min(22, Math.max(...items.map((i) => i.venue.length)));

//   const boardRef = useRef<HTMLDivElement>(null);
//   const [active, setActive] = useState(0);
//   const [runs, setRuns] = useState<number[]>(() => items.map(() => 0));
//   const [hold, setHold] = useState(false);
//   const [paused, setPaused] = useState(false);
//   const [reduced, setReduced] = useState(false);
//   const [seen, setSeen] = useState(false);

//   const flip = (i: number) => setRuns((r) => r.map((n, k) => (k === i ? n + 1 : n)));

//   useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     setReduced(mq.matches);
//     const on = (e: MediaQueryListEvent) => setReduced(e.matches);
//     mq.addEventListener('change', on);
//     return () => mq.removeEventListener('change', on);
//   }, []);

//   /* Flip the whole board once when it scrolls into view */
//   useEffect(() => {
//     const el = boardRef.current;
//     if (!el || !('IntersectionObserver' in window)) {
//       setSeen(true);
//       return undefined;
//     }
//     const io = new IntersectionObserver(
//       ([e]) => {
//         if (e.isIntersecting) {
//           setSeen(true);
//           setRuns((r) => r.map((n) => n + 1));
//           io.disconnect();
//         }
//       },
//       { threshold: 0.25 },
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   const stopped = hold || paused || reduced || !seen;
//   const go = (i: number) => {
//     setActive(i);
//     flip(i);
//   };

//   return (
//     <section
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-[#f6f6f7] py-14 text-black md:py-20"
//     >
//       <style>{CSS}</style>
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
//                 <Trophy className="h-3.5 w-3.5 text-[#A11D21]" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey pitches and Olympic
//                 aquatic venues—our installations power official national and international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <Link
//               href="/projects"
//               className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black shadow-sm transition-all hover:border-black hover:bg-black hover:text-white"
//             >
//               Explore All Venues
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </InViewReveal>
//         </div>

//         {/* The board */}
//         <div
//           ref={boardRef}
//           className="mt-8 overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-[#0b0b0c] text-white shadow-[0_28px_70px_-30px_rgba(0,0,0,0.5)] lg:mt-10"
//           onMouseEnter={() => setHold(true)}
//           onMouseLeave={() => setHold(false)}
//           onFocus={() => setHold(true)}
//           onBlur={() => setHold(false)}
//         >
//           <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
//             <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60">
//               <span className="relative flex h-2 w-2">
//                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60 motion-reduce:animate-none" />
//                 <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
//               </span>
//               Fixtures
//             </p>
//             <div className="flex items-center gap-3">
//               <span className="font-mono text-[11px] tracking-wider text-white/45">
//                 {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setPaused((p) => !p)}
//                 aria-pressed={paused}
//                 aria-label={paused ? 'Resume board' : 'Pause board'}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80 transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
//               >
//                 {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
//                 {paused ? 'Play' : 'Pause'}
//               </button>
//             </div>
//           </div>

//           <ul className="divide-y divide-white/10">
//             {items.map((item, i) => {
//               const color = DIVISION_COLORS[item.division];
//               const open = i === active;
//               return (
//                 <li key={item.id} className={`relative transition-colors duration-500 ${open ? 'bg-white/[0.05]' : ''}`}>
//                   <span
//                     aria-hidden="true"
//                     className="absolute inset-y-0 left-0 w-1 transition-opacity duration-300"
//                     style={{ backgroundColor: color.c2, opacity: open ? 1 : 0.35 }}
//                   />
//                   <button
//                     type="button"
//                     onClick={() => go(i)}
//                     aria-expanded={open}
//                     className="grid w-full gap-x-6 gap-y-2.5 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:items-center"
//                   >
//                     <Flaps text={item.federation} len={fedLen} run={runs[i]} hot={open} />
//                     <span className="min-w-0">
//                       <span
//                         className={`block font-heading text-lg leading-snug transition-colors sm:text-xl ${
//                           open ? 'font-bold text-white' : 'font-semibold text-white/70'
//                         }`}
//                       >
//                         {item.title}
//                       </span>
//                       <span
//                         className="mt-0.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
//                         style={{ color: color.c2 }}
//                       >
//                         <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} aria-hidden="true" />
//                         {item.divisionLabel}
//                       </span>
//                     </span>
//                     <Flaps text={item.venue} len={venueLen} run={runs[i]} hot={open} />
//                   </button>

//                   <div
//                     className={`grid transition-[grid-template-rows] duration-500 ease-out ${
//                       open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="flex flex-col gap-3 px-5 pb-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
//                         <p className="max-w-2xl text-sm leading-relaxed text-white/70">{item.summary}</p>
//                         <div className="flex flex-wrap gap-2">
//                           {item.specs.map((spec) => (
//                             <span
//                               key={spec}
//                               className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-white/90"
//                             >
//                               {spec}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {open && (
//                     <span aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-[3px] bg-white/10">
//                       <span
//                         key={`${active}-${reduced}`}
//                         className="cw-fill block h-full"
//                         style={
//                           {
//                             backgroundColor: color.c2,
//                             '--cw-ms': `${SLIDE_MS}ms`,
//                             animationPlayState: stopped ? 'paused' : 'running',
//                             ...(reduced ? { animation: 'none', transform: 'scaleX(1)' } : null),
//                           } as CSSProperties
//                         }
//                         onAnimationEnd={() => go((active + 1) % items.length)}
//                       />
//                     </span>
//                   )}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>
//       </Container>
//     </section>
//   );
// }







// import Link from 'next/link';
// import { ArrowUpRight, MapPin, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import SafeImage from '@/components/atoms/SafeImage';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// // Brand palette: Black #000, White #FFF, Neutral Grey #B3B3B3, Charcoal Grey #5B5B5B
// // Division colors are kept only as a small identity dot.
// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// const THEMES = [
//   {
//     card: 'bg-black text-white border-black',
//     muted: 'text-[#B3B3B3]',
//     rule: 'border-[#5B5B5B]',
//     pill: 'bg-white text-black',
//   },
//   {
//     card: 'bg-white text-black border-black',
//     muted: 'text-[#5B5B5B]',
//     rule: 'border-[#B3B3B3]',
//     pill: 'bg-black text-white',
//   },
//   {
//     card: 'bg-[#B3B3B3] text-black border-[#B3B3B3]',
//     muted: 'text-black/70',
//     rule: 'border-black/30',
//     pill: 'bg-black text-white',
//   },
// ] as const;

// const TOP_HEIGHT = 440; // px, the featured (tallest) column
// const STEP = 56; // px lost per step away from the center
// const MIN_HEIGHT = 330;

// const pad = (n: number) => String(n).padStart(2, '0');

// type PodiumEntry = { item: ChampionshipItem; rank: number; dist: number };

// /** Featured in the middle, the rest alternating around it */
// function buildPodium(): PodiumEntry[] {
//   const featured = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
//   const rest = CHAMPIONSHIPS_DATA.filter((c) => c.id !== featured.id).map((item, i) => ({
//     item,
//     rank: i + 2,
//   }));

//   const right = rest.filter((_, i) => i % 2 === 0);
//   const left = rest.filter((_, i) => i % 2 === 1).reverse();

//   const ordered = [
//     ...left,
//     { item: featured, rank: 1 },
//     ...right,
//   ];
//   const center = left.length;

//   return ordered.map((entry, i) => ({ ...entry, dist: Math.abs(i - center) }));
// }

// function PodiumColumn({ entry }: { entry: PodiumEntry }) {
//   const { item, rank, dist } = entry;
//   const t = THEMES[Math.min(dist, THEMES.length - 1)];
//   const color = DIVISION_COLORS[item.division];
//   const height = Math.max(MIN_HEIGHT, TOP_HEIGHT - dist * STEP);

//   return (
//     <article
//       style={{ '--h': `${height}px` } as React.CSSProperties}
//       className={`group relative flex w-full flex-col overflow-hidden rounded-t-3xl border border-b-0 transition-[height] duration-500 ease-out motion-reduce:transition-none lg:h-[var(--h)] lg:hover:h-[calc(var(--h)+28px)] ${t.card}`}
//     >
//       {/* Image */}
//       <div className="relative h-44 shrink-0 overflow-hidden bg-black lg:h-auto lg:min-h-[130px] lg:flex-1">
//         <SafeImage
//           src={item.image}
//           alt={item.title}
//           loading="lazy"
//           decoding="async"
//           className="absolute inset-0 h-full w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
//         />
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,transparent_40%,rgba(0,0,0,0.55)_100%)]"
//         />
//         <span
//           aria-hidden="true"
//           className="pointer-events-none absolute -bottom-5 left-3 select-none font-mono text-[7rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]"
//         >
//           {pad(rank)}
//         </span>
//         <span
//           className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${t.pill}`}
//         >
//           <Trophy className="h-3 w-3" aria-hidden="true" />
//           {item.federation}
//         </span>
//       </div>

//       {/* Copy */}
//       <div className="shrink-0 p-4 sm:p-5">
//         <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em]">
//           <span
//             className="h-1.5 w-1.5 rounded-full"
//             style={{ backgroundColor: color.c2 }}
//             aria-hidden="true"
//           />
//           <span className="truncate">{item.divisionLabel}</span>
//         </p>

//         <h3 className="mt-2 line-clamp-2 font-heading text-lg font-semibold leading-tight tracking-tight">
//           {item.title}
//         </h3>

//         <p className={`mt-1.5 line-clamp-2 text-xs font-light leading-relaxed ${t.muted}`}>
//           {item.summary}
//         </p>

//         <p
//           className={`mt-3 flex items-center justify-between gap-2 border-t pt-3 text-[11px] font-medium ${t.rule}`}
//         >
//           <span className="inline-flex min-w-0 items-center gap-1">
//             <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
//             <span className="truncate">{item.venue}</span>
//           </span>
//           {item.specs[0] && (
//             <span className={`shrink-0 font-mono text-[10px] ${t.muted}`}>{item.specs[0]}</span>
//           )}
//         </p>
//       </div>
//     </article>
//   );
// }

// export default function ChampionshipsSection() {
//   const podium = buildPodium();

//   return (
//     <section
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-white py-14 text-black md:py-20"
//     >
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5B5B5B]">
//                 <span className="h-px w-10 bg-black" aria-hidden="true" />
//                 <Trophy className="h-3.5 w-3.5 text-black" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm font-light leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey
//                 pitches and Olympic aquatic venues—our installations power official national and
//                 international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <Link
//               href="/projects"
//               className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#5B5B5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
//             >
//               Explore All Venues
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </InViewReveal>
//         </div>

//         {/* Podium */}
//         <div className="mt-10 lg:mt-14">
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:items-end lg:gap-3">
//             {podium.map((entry, i) => (
//               <InViewReveal
//                 key={entry.item.id}
//                 delay={150 + i * 90}
//                 className="flex lg:min-w-0 lg:flex-1 lg:items-end"
//               >
//                 <PodiumColumn entry={entry} />
//               </InViewReveal>
//             ))}
//           </div>

//           {/* Podium base */}
//           <div className="mt-0 flex h-10 items-center justify-between gap-4 rounded-b-xl bg-black px-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#B3B3B3] max-lg:mt-4 max-lg:rounded-xl">
//             <span>Official Championship Venues</span>
//             <span className="hidden sm:inline">{pad(CHAMPIONSHIPS_DATA.length)} Venues</span>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }





// 'use client';

// import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
// import Link from 'next/link';
// import { ArrowUpRight, Check, MapPin, Pause, Play, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// /*
//   Championship record: every tournament is an ink stamp on a page, like a passport.
//   The stamps thud in when the section appears; the active one is pressed in full ink and
//   its details open on the right. Every 4s the next stamp becomes active. No photos needed.
// */

// const SLIDE_MS = 4000;
// const TILTS = [-7, 5, -3, 8, -5, 4, -8, 6];

// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// /* small line drawings for the middle of each stamp, 240x150 box */
// const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
// const C = (cx: number, cy: number, r: number) =>
//   `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
// const WAVE = (y: number) => `M20 ${y}Q50 ${y - 12} 80 ${y}T140 ${y}T200 ${y}`;

// const DRAWINGS: Record<ClientDivisionKey, string[]> = {
//   sports: [R(10, 10, 220, 130), 'M120 10V140', C(120, 75, 24), R(10, 45, 38, 60), R(192, 45, 38, 60)],
//   aquatics: [R(10, 20, 220, 110), 'M10 47H230', 'M10 75H230', 'M10 103H230', WAVE(142)],
//   play: ['M120 10L228 140H12Z', 'M120 10L66 140', 'M120 10V140', 'M120 10L174 140', 'M77 60H163'],
//   scapes: ['M10 140H230', 'M10 140Q70 70 120 105T200 80Q222 80 230 100V140', C(64, 50, 22), 'M64 72V110'],
//   tech: [R(24, 14, 192, 96), 'M120 110V132', 'M76 132H164', 'M52 40H92V62H52V84H92', 'M132 40V84'],
// };

// const CSS = `
// @keyframes cw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
// @keyframes cw-stamp{0%{opacity:0;transform:scale(1.55) rotate(var(--r))}55%{opacity:1;transform:scale(.94) rotate(var(--r))}100%{opacity:1;transform:scale(1) rotate(var(--r))}}
// @keyframes cw-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
// .cw-fill{transform-origin:left;animation:cw-fill var(--cw-ms,4000ms) linear forwards}
// .cw-stamp{opacity:0;transform:rotate(var(--r))}
// .cw-stamp.cw-on{animation:cw-stamp .55s cubic-bezier(.3,.7,.3,1) forwards;animation-delay:var(--d)}
// .cw-in{animation:cw-in .5s ease-out both}
// @media (prefers-reduced-motion:reduce){.cw-stamp,.cw-stamp.cw-on{animation:none;opacity:1}.cw-in{animation:none}}
// `;

// function Stamp({ item, active }: { item: ChampionshipItem; active: boolean }) {
//   const uid = useId().replace(/:/g, '');
//   const color = DIVISION_COLORS[item.division];
//   const fed = item.federation.toUpperCase();
//   const venue = item.venue.toUpperCase().slice(0, 24);

//   return (
//     <svg
//       viewBox="0 0 200 200"
//       role="img"
//       aria-label={`${item.federation}, ${item.venue}`}
//       className="h-full w-full overflow-visible"
//     >
//       <defs>
//         <path id={`t${uid}`} d="M 38 100 A 62 62 0 0 1 162 100" />
//         <path id={`b${uid}`} d="M 26 100 A 74 74 0 0 0 174 100" />
//         <filter id={`ink${uid}`} x="-5%" y="-5%" width="110%" height="110%">
//           <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n" />
//           <feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" result="d" />
//           <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -11 7.2" result="speck" />
//           <feComposite in="d" in2="speck" operator="in" />
//         </filter>
//       </defs>

//       {/* selection ring, drawn outside the ink */}
//       <circle
//         cx="100"
//         cy="100"
//         r="99"
//         fill="none"
//         stroke={color.c2}
//         strokeWidth="1.5"
//         strokeDasharray="3 6"
//         className="transition-opacity duration-300"
//         opacity={active ? 0.9 : 0}
//       />

//       <g
//         filter={`url(#ink${uid})`}
//         fill="none"
//         stroke={color.c1}
//         className="transition-opacity duration-500"
//         opacity={active ? 1 : 0.5}
//       >
//         <circle cx="100" cy="100" r="92" strokeWidth="4" />
//         <circle cx="100" cy="100" r="84" strokeWidth="1.2" />
//         <circle cx="100" cy="100" r="49" strokeWidth="1.2" />

//         <text fill={color.c1} stroke="none" fontSize="15" fontWeight="800" letterSpacing="3" textAnchor="middle">
//           <textPath href={`#t${uid}`} startOffset="50%">
//             {fed}
//           </textPath>
//         </text>
//         <text fill={color.c1} stroke="none" fontSize="10.5" fontWeight="700" letterSpacing="2" textAnchor="middle">
//           <textPath href={`#b${uid}`} startOffset="50%">
//             {venue}
//           </textPath>
//         </text>

//         {/* side stars */}
//         <path d="M30 100l3-6 3 6-3 6z M164 100l3-6 3 6-3 6z" fill={color.c1} stroke="none" />

//         {/* division drawing */}
//         <g transform="translate(66 78) scale(0.28)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
//           {DRAWINGS[item.division].map((d, i) => (
//             <path key={i} d={d} />
//           ))}
//         </g>
//         <text x="100" y="128" fill={color.c1} stroke="none" fontSize="8.5" fontWeight="800" letterSpacing="2" textAnchor="middle">
//           {item.divisionLabel.toUpperCase()}
//         </text>
//       </g>
//     </svg>
//   );
// }

// export default function ChampionshipsSection() {
//   const featured = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
//   const items: ChampionshipItem[] = [featured, ...CHAMPIONSHIPS_DATA.filter((c) => c.id !== featured.id)];

//   const pageRef = useRef<HTMLDivElement>(null);
//   const [active, setActive] = useState(0);
//   const [seen, setSeen] = useState(false);
//   const [hold, setHold] = useState(false);
//   const [paused, setPaused] = useState(false);
//   const [reduced, setReduced] = useState(false);

//   useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     setReduced(mq.matches);
//     const on = (e: MediaQueryListEvent) => setReduced(e.matches);
//     mq.addEventListener('change', on);
//     return () => mq.removeEventListener('change', on);
//   }, []);

//   useEffect(() => {
//     const el = pageRef.current;
//     if (!el || !('IntersectionObserver' in window)) {
//       setSeen(true);
//       return undefined;
//     }
//     const io = new IntersectionObserver(
//       ([e]) => {
//         if (e.isIntersecting) {
//           setSeen(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.3 },
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   const stopped = hold || paused || reduced || !seen;
//   const item = items[active];
//   const color = DIVISION_COLORS[item.division];

//   return (
//     <section
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-[#f6f6f7] py-14 text-black md:py-20"
//     >
//       <style>{CSS}</style>
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
//                 <Trophy className="h-3.5 w-3.5 text-[#A11D21]" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey pitches and Olympic
//                 aquatic venues—our installations power official national and international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <Link
//               href="/projects"
//               className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black shadow-sm transition-all hover:border-black hover:bg-black hover:text-white"
//             >
//               Explore All Venues
//               <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </InViewReveal>
//         </div>

//         <div
//           ref={pageRef}
//           className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-12 lg:gap-6"
//           onMouseEnter={() => setHold(true)}
//           onMouseLeave={() => setHold(false)}
//           onFocus={() => setHold(true)}
//           onBlur={() => setHold(false)}
//         >
//           {/* The page of stamps */}
//           <div
//             className="min-w-0 overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-white p-4 sm:p-6 lg:col-span-7"
//             style={{
//               backgroundImage:
//                 'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(0,0,0,0.045) 31px, rgba(0,0,0,0.045) 32px)',
//             }}
//           >
//             <p className="mb-2 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-black/40">
//               <span>Championship record</span>
//               <span>
//                 {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
//               </span>
//             </p>

//             <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-0 sm:gap-x-3">
//               {items.map((it, i) => (
//                 <li
//                   key={it.id}
//                   className={`${i === 0 ? 'w-[46%] sm:w-[34%]' : 'w-[40%] sm:w-[29%]'}`}
//                 >
//                   <button
//                     type="button"
//                     onClick={() => setActive(i)}
//                     aria-label={`${it.title}, ${it.venue}`}
//                     aria-pressed={i === active}
//                     className={`cw-stamp ${seen ? 'cw-on' : ''} block aspect-square w-full rounded-full p-1 transition-transform duration-300 hover:scale-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
//                       i === active ? 'scale-105' : ''
//                     }`}
//                     style={{ '--r': `${TILTS[i % TILTS.length]}deg`, '--d': `${i * 0.14}s` } as CSSProperties}
//                   >
//                     <Stamp item={it} active={i === active} />
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Details of the active stamp */}
//           <div className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)] sm:p-7 lg:col-span-5">
//             <div key={item.id} className="cw-in">
//               <div className="flex flex-wrap items-center gap-2">
//                 <span
//                   className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
//                   style={{ backgroundColor: color.c1, border: `1px solid ${color.c2}99` }}
//                 >
//                   <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//                   {item.divisionLabel}
//                 </span>
//                 <span className="rounded-full border border-black/10 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-semibold text-black">
//                   {item.federation}
//                 </span>
//               </div>

//               <h3 className="mt-5 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
//                 {item.title}
//               </h3>
//               <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-black/60">
//                 <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
//                 {item.venue}
//               </p>
//               <p className="mt-4 text-sm leading-relaxed text-neutral-600">{item.summary}</p>

//               <ul className="mt-5 grid gap-2 sm:grid-cols-2">
//                 {item.specs.map((spec) => (
//                   <li key={spec} className="flex items-center gap-2 text-xs font-medium text-neutral-800">
//                     <span
//                       className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
//                       style={{ backgroundColor: color.c1 }}
//                     >
//                       <Check className="h-3 w-3" aria-hidden="true" />
//                     </span>
//                     {spec}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="mt-6 flex items-center gap-3">
//               <span aria-hidden="true" className="relative block h-[3px] flex-1 overflow-hidden rounded-full bg-black/10">
//                 <span
//                   key={`${active}-${reduced}`}
//                   className="cw-fill block h-full"
//                   style={
//                     {
//                       backgroundColor: color.c2,
//                       '--cw-ms': `${SLIDE_MS}ms`,
//                       animationPlayState: stopped ? 'paused' : 'running',
//                       ...(reduced ? { animation: 'none', transform: 'scaleX(1)' } : null),
//                     } as CSSProperties
//                   }
//                   onAnimationEnd={() => setActive((i) => (i + 1) % items.length)}
//                 />
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setPaused((p) => !p)}
//                 aria-pressed={paused}
//                 aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
//                 className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
//               >
//                 {paused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
//                 {paused ? 'Play' : 'Pause'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }








// 'use client';

// import { useCallback, useEffect, useRef, useState } from 'react';
// import type { CSSProperties, KeyboardEvent } from 'react';
// import Link from 'next/link';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { ArrowUpRight, MapPin, Trophy } from 'lucide-react';
// import Container from '@/components/atoms/Container';
// import { InViewReveal } from '@/components/atoms/GsapReveal';
// import SafeImage from '@/components/atoms/SafeImage';
// import { CHAMPIONSHIPS_DATA, type ChampionshipItem } from '@/constants/championshipsData';
// import type { ClientDivisionKey } from '@/types/clients';

// gsap.registerPlugin(ScrollTrigger);

// const DIVISION_COLORS: Record<ClientDivisionKey, { c1: string; c2: string }> = {
//   sports: { c1: '#A11D21', c2: '#DE1F26' },
//   aquatics: { c1: '#0083BD', c2: '#14C1E2' },
//   play: { c1: '#90268F', c2: '#DF72E8' },
//   scapes: { c1: '#024A3F', c2: '#8DC85B' },
//   tech: { c1: '#352A75', c2: '#6481BD' },
// };

// const LINE = '#d4d4d8';
// const AUTO_SECONDS = 6;

// const ALL_IDS = CHAMPIONSHIPS_DATA.map((c) => c.id);
// const BY_ID = new Map(CHAMPIONSHIPS_DATA.map((c) => [c.id, c]));
// const INITIAL_FEATURED = CHAMPIONSHIPS_DATA.find((c) => c.featured) ?? CHAMPIONSHIPS_DATA[0];
// const INITIAL_SIDES = CHAMPIONSHIPS_DATA.filter((c) => c.id !== INITIAL_FEATURED.id).map((c) => c.id);

// const HALF = Math.ceil(INITIAL_SIDES.length / 2);

// const isDesktop = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
// const prefersReduced = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// /* ───────────────────────── Side match (خانة جانبية) ───────────────────────── */

// interface MatchProps {
//   item: ChampionshipItem;
//   position: number;
//   side: 'l' | 'r';
//   onLit: (id: string | null) => void;
//   onPromote: (id: string) => void;
// }

// function VenueMatch({ item, position, side, onLit, onPromote }: MatchProps) {
//   const color = DIVISION_COLORS[item.division];

//   const onKey = (e: KeyboardEvent<HTMLElement>) => {
//     if (e.key === 'Enter' || e.key === ' ') {
//       e.preventDefault();
//       onPromote(item.id);
//     }
//   };

//   return (
//     <li data-match={side} data-slot={item.id} className="lg:p-2">
//       <article
//         role="button"
//         tabIndex={0}
//         aria-label={`Feature ${item.title} on stage`}
//         onClick={() => onPromote(item.id)}
//         onKeyDown={onKey}
//         onPointerEnter={() => onLit(item.id)}
//         onPointerLeave={() => onLit(null)}
//         onFocus={() => onLit(item.id)}
//         onBlur={() => onLit(null)}
//         className="group relative flex h-full min-h-[150px] cursor-pointer overflow-hidden rounded-2xl border border-black/10 bg-white outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] focus-visible:ring-2 focus-visible:ring-black/50"
//       >
//         {/* Image */}
//         <div className="relative w-[38%] shrink-0 overflow-hidden bg-neutral-900">
//           <SafeImage
//             src={item.image}
//             alt={item.title}
//             loading="lazy"
//             decoding="async"
//             className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//           />
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,transparent_45%,rgba(0,0,0,0.55)_100%)]"
//           />
//           <span
//             className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
//             style={{ backgroundColor: `${color.c1}dd`, border: `1px solid ${color.c2}99` }}
//           >
//             <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//             {item.divisionLabel}
//           </span>
//           <span className="absolute bottom-1.5 left-2 font-mono text-[10px] font-bold tracking-[0.2em] text-white/85">
//             {String(position).padStart(2, '0')}
//           </span>
//           <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
//             Spotlight
//             <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
//           </span>
//         </div>

//         {/* Text */}
//         <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-4">
//           <div>
//             <p className="inline-flex max-w-full items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
//               <Trophy className="h-3 w-3 shrink-0 text-amber-500" aria-hidden="true" />
//               <span className="truncate">{item.federation}</span>
//             </p>
//             <h3 className="mt-1 line-clamp-2 font-heading text-[15px] font-bold leading-snug text-black">
//               {item.title}
//             </h3>
//             <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-600">{item.summary}</p>
//           </div>
//           <div className="mt-2 flex items-center justify-between gap-2 border-t border-black/[0.08] pt-2 text-[10px] font-medium text-neutral-500">
//             <span className="inline-flex min-w-0 items-center gap-1">
//               <MapPin className="h-3 w-3 shrink-0 text-black" aria-hidden="true" />
//               <span className="truncate">{item.venue}</span>
//             </span>
//             <span className="shrink-0 font-mono text-neutral-400">{item.specs[0]}</span>
//           </div>
//         </div>

//         <span
//           aria-hidden="true"
//           className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100"
//           style={{ backgroundImage: `linear-gradient(90deg, ${color.c1}, ${color.c2})` }}
//         />
//       </article>
//     </li>
//   );
// }

// /* ───────────────────────── Connector (خطوط التوصيل) ───────────────────────── */

// interface ConnectorProps {
//   items: ChampionshipItem[];
//   side: 'l' | 'r';
//   lit: string | null;
// }

// function Connector({ items, side, lit }: ConnectorProps) {
//   const k = items.length;
//   const left = side === 'l';
//   /* الخط بيطلع من الكارت ناحية العمود الوسطي */
//   const stubPos = left ? 'left-0 origin-left' : 'right-0 origin-right';
//   const linkPos = left ? 'right-0 origin-left' : 'left-0 origin-right';
//   const from = left ? 0 : 100;
//   const to = left ? 100 : 0;

//   const litItem = items.find((it) => it.id === lit);
//   const linkColor = litItem ? DIVISION_COLORS[litItem.division].c2 : LINE;

//   const pulse = (key: string) => (
//     <span
//       key={key}
//       data-pulse
//       data-from={from}
//       data-to={to}
//       className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DE1F26] opacity-0 shadow-[0_0_10px_2px_rgba(222,31,38,0.55)]"
//     />
//   );

//   return (
//     <div aria-hidden="true" className="relative hidden lg:block">
//       {/* Row stubs */}
//       {items.map((it, i) => {
//         const isLit = it.id === lit;
//         return (
//           <span
//             key={it.id}
//             data-stub
//             className={`absolute h-px w-1/2 transition-colors duration-300 ${stubPos}`}
//             style={{
//               top: `${((i + 0.5) / k) * 100}%`,
//               backgroundColor: isLit ? DIVISION_COLORS[it.division].c2 : LINE,
//               height: isLit ? 2 : 1,
//             }}
//           >
//             {pulse(`p-${it.id}`)}
//           </span>
//         );
//       })}

//       {/* Spine */}
//       {k > 1 && (
//         <span
//           data-spine
//           className="absolute left-1/2 w-px origin-top bg-[#d4d4d8]"
//           style={{ top: `${50 / k}%`, bottom: `${50 / k}%` }}
//         />
//       )}

//       {/* Link to the stage */}
//       <span
//         data-link
//         className={`absolute top-1/2 h-px w-1/2 transition-colors duration-300 ${linkPos}`}
//         style={{ backgroundColor: linkColor, height: litItem ? 2 : 1 }}
//       >
//         {pulse('p-link')}
//       </span>

//       {/* Junction dot */}
//       <span
//         className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white transition-colors duration-300"
//         style={{ borderColor: litItem ? linkColor : '#a1a1aa' }}
//       />
//     </div>
//   );
// }

// /* ───────────────────────── Stage (الملعب اللي على المنصة) ───────────────────────── */

// function StageVenue({ item, position, total }: { item: ChampionshipItem; position: number; total: number }) {
//   const color = DIVISION_COLORS[item.division];

//   return (
//     <article
//       data-featured
//       aria-live="polite"
//       className="group relative flex h-full min-h-[440px] w-full flex-col justify-end overflow-hidden rounded-[28px] border border-black/10 border-b-[4px] border-b-[#050505] bg-[#0a0a0a] text-white"
//       style={{ boxShadow: `0 24px 60px -20px rgba(0,0,0,0.4), 0 0 0 1px ${color.c2}33` }}
//     >
//       <SafeImage
//         src={item.image}
//         alt={item.title}
//         loading="lazy"
//         decoding="async"
//         className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.35)_60%,rgba(0,0,0,0.1)_100%)] transition-opacity duration-500 group-hover:opacity-50"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_32%,rgba(0,0,0,0.92)_100%)]"
//       />

//       <div data-fc className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-5">
//         <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
//           <Trophy className="h-3 w-3 text-[#A11D21]" aria-hidden="true" />
//           Now on Stage
//           <span className="font-mono text-black/45">
//             {String(position).padStart(2, '0')}/{String(total).padStart(2, '0')}
//           </span>
//         </span>
//         <span
//           className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
//           style={{ backgroundColor: `${color.c1}e0`, border: `1px solid ${color.c2}99` }}
//         >
//           <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color.c2 }} />
//           {item.divisionLabel}
//         </span>
//       </div>

//       <div className="relative z-10 p-5 sm:p-6">
//         <p data-fc className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/75">
//           <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
//           {item.venue}
//         </p>
//         <h3 data-fc className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]">
//           {item.title}
//         </h3>
//         <p data-fc className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-white/80">
//           {item.summary}
//         </p>
//         <div data-fc className="mt-4 flex flex-wrap items-center gap-2">
//           <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-md">
//             <Trophy className="h-3 w-3 text-amber-400" aria-hidden="true" />
//             {item.federation}
//           </span>
//           {item.specs.slice(0, 3).map((spec) => (
//             <span
//               key={spec}
//               className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur-sm"
//             >
//               {spec}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Auto-rotation progress */}
//       <span
//         aria-hidden="true"
//         data-progress
//         className="absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left scale-x-0 bg-white/80"
//       />
//     </article>
//   );
// }

// /* ───────────────────────── Section ───────────────────────── */

// export default function ChampionshipsSection() {
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const bracketRef = useRef<HTMLDivElement | null>(null);
//   const prevCenter = useRef<string>(INITIAL_FEATURED.id);
//   const flashTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

//   const [centerId, setCenterId] = useState<string>(INITIAL_FEATURED.id);
//   const [sideIds, setSideIds] = useState<string[]>(INITIAL_SIDES);
//   const [hoverId, setHoverId] = useState<string | null>(null);
//   const [flashId, setFlashId] = useState<string | null>(null);

//   const n = ALL_IDS.length;
//   const center = BY_ID.get(centerId) ?? INITIAL_FEATURED;
//   const leftItems = sideIds.slice(0, HALF).map((id) => BY_ID.get(id)).filter((x): x is ChampionshipItem => !!x);
//   const rightItems = sideIds.slice(HALF).map((id) => BY_ID.get(id)).filter((x): x is ChampionshipItem => !!x);
//   const litId = hoverId ?? flashId;

//   const cols = [
//     leftItems.length ? 'minmax(0,1fr) 56px' : '',
//     'minmax(0,1.25fr)',
//     rightItems.length ? '56px minmax(0,1fr)' : '',
//   ]
//     .filter(Boolean)
//     .join(' ');
//   const treeStyle = { '--cols': cols } as CSSProperties;

//   /* التبديل: الملعب المختار بيطلع للنص، والقديم بياخد مكانه */
//   const promote = useCallback(
//     (id: string) => {
//       if (id === centerId) return;
//       const outgoing = centerId;
//       setSideIds((prev) => prev.map((x) => (x === id ? outgoing : x)));
//       setCenterId(id);
//       setFlashId(outgoing);
//       window.clearTimeout(flashTimer.current);
//       flashTimer.current = setTimeout(() => setFlashId(null), 1500);
//     },
//     [centerId]
//   );

//   useEffect(() => () => window.clearTimeout(flashTimer.current), []);

//   /* Intro */
//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section || prefersReduced()) return undefined;

//     const pulses: gsap.core.Timeline[] = [];

//     const ctx = gsap.context(() => {
//       const startPulses = () => {
//         gsap.utils.toArray<HTMLElement>('[data-pulse]').forEach((el, i) => {
//           const from = Number(el.dataset.from);
//           const to = Number(el.dataset.to);
//           const tl = gsap
//             .timeline({ repeat: -1, repeatDelay: 1.2, delay: i * 0.25 })
//             .set(el, { left: `${from}%`, opacity: 0 })
//             .to(el, { opacity: 1, duration: 0.25 })
//             .to(el, { left: `${to}%`, duration: 1.6, ease: 'none' }, 0)
//             .to(el, { opacity: 0, duration: 0.25 }, '>-0.25');
//           pulses.push(tl);
//         });
//       };

//       gsap
//         .timeline({
//           scrollTrigger: { trigger: section, start: 'top 70%', once: true },
//           defaults: { ease: 'power3.out' },
//         })
//         .fromTo(
//           '[data-featured]',
//           { opacity: 0, scale: 0.94, y: 30 },
//           { opacity: 1, scale: 1, y: 0, duration: 0.9, clearProps: 'opacity,transform' }
//         )
//         .fromTo(
//           '[data-match="l"]',
//           { opacity: 0, x: -40 },
//           { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, clearProps: 'opacity,transform' },
//           '-=0.5'
//         )
//         .fromTo(
//           '[data-match="r"]',
//           { opacity: 0, x: 40 },
//           { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, clearProps: 'opacity,transform' },
//           '<'
//         )
//         .fromTo('[data-stub]', { scaleX: 0 }, { scaleX: 1, duration: 0.6, stagger: 0.06, ease: 'power2.inOut' }, '-=0.3')
//         .fromTo('[data-spine]', { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: 'power2.inOut' }, '-=0.3')
//         .fromTo(
//           '[data-link]',
//           { scaleX: 0 },
//           { scaleX: 1, duration: 0.6, ease: 'power2.inOut', onComplete: startPulses },
//           '-=0.2'
//         );

//       /* النقط بتقف وهي بره الشاشة */
//       ScrollTrigger.create({
//         trigger: section,
//         start: 'top bottom',
//         end: 'bottom top',
//         onToggle: (self) => pulses.forEach((t) => (self.isActive ? t.resume() : t.pause())),
//       });
//     }, section);

//     return () => {
//       pulses.forEach((t) => t.kill());
//       ctx.revert();
//     };
//   }, []);

//   /* أنيميشن التبديل: المنصة بتتجدد، والملعب النازل بيطلع من النص لمكانه */
//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section || prevCenter.current === centerId) return undefined;

//     const outgoing = prevCenter.current;
//     prevCenter.current = centerId;
//     if (prefersReduced()) return undefined;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         '[data-featured]',
//         { opacity: 0.35, scale: 0.95 },
//         { opacity: 1, scale: 1, duration: 0.75, ease: 'power3.out', clearProps: 'opacity,transform' }
//       );
//       gsap.fromTo(
//         '[data-featured] [data-fc]',
//         { opacity: 0, y: 16 },
//         { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, delay: 0.15, ease: 'power3.out', clearProps: 'opacity,transform' }
//       );

//       const slot = gsap.utils.toArray<HTMLElement>('[data-slot]').find((el) => el.dataset.slot === outgoing);
//       if (slot) {
//         const fromLeft = slot.dataset.match === 'l';
//         const start = isDesktop() ? { x: fromLeft ? 140 : -140, y: 0 } : { x: 0, y: -50 };
//         gsap.fromTo(
//           slot,
//           { opacity: 0, ...start },
//           { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'opacity,transform' }
//         );
//       }
//     }, section);

//     return () => ctx.revert();
//   }, [centerId]);

//   /* التناوب التلقائي: بيقف مع الـhover والـfocus ولما السكشن يخرج من الشاشة */
//   useEffect(() => {
//     const section = sectionRef.current;
//     const bracket = bracketRef.current;
//     if (!section || !bracket || n < 2 || prefersReduced()) return undefined;

//     const bar = section.querySelector<HTMLElement>('[data-progress]');
//     if (!bar) return undefined;

//     const state = { hover: false, view: false, hidden: document.hidden };
//     const nextId = ALL_IDS[(ALL_IDS.indexOf(centerId) + 1) % n];

//     const tween = gsap.fromTo(
//       bar,
//       { scaleX: 0 },
//       { scaleX: 1, duration: AUTO_SECONDS, ease: 'none', paused: true, onComplete: () => promote(nextId) }
//     );

//     const sync = () => tween.paused(state.hover || !state.view || state.hidden);

//     const st = ScrollTrigger.create({
//       trigger: section,
//       start: 'top 85%',
//       end: 'bottom 15%',
//       onToggle: (self) => {
//         state.view = self.isActive;
//         sync();
//       },
//     });
//     state.view = st.isActive;

//     const enter = () => {
//       state.hover = true;
//       sync();
//     };
//     const leave = () => {
//       state.hover = false;
//       sync();
//     };
//     const vis = () => {
//       state.hidden = document.hidden;
//       sync();
//     };

//     bracket.addEventListener('pointerenter', enter);
//     bracket.addEventListener('pointerleave', leave);
//     bracket.addEventListener('focusin', enter);
//     bracket.addEventListener('focusout', leave);
//     document.addEventListener('visibilitychange', vis);
//     sync();

//     return () => {
//       tween.kill();
//       st.kill();
//       gsap.set(bar, { scaleX: 0 });
//       bracket.removeEventListener('pointerenter', enter);
//       bracket.removeEventListener('pointerleave', leave);
//       bracket.removeEventListener('focusin', enter);
//       bracket.removeEventListener('focusout', leave);
//       document.removeEventListener('visibilitychange', vis);
//     };
//   }, [centerId, promote, n]);

//   return (
//     <section
//       ref={sectionRef}
//       id="championships"
//       aria-label="Championships and international tournaments"
//       className="relative overflow-hidden bg-[#f6f6f7] py-12 text-black md:py-16"
//     >
//       <Container>
//         <div className="flex flex-wrap items-end justify-between gap-6">
//           <div className="max-w-2xl">
//             <InViewReveal>
//               <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-black/60">
//                 <Trophy className="h-3.5 w-3.5 text-[#A11D21]" aria-hidden="true" />
//                 Championship Venues &amp; Tournaments
//               </p>
//               <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-black sm:text-4xl md:text-5xl">
//                 Built for <span className="font-semibold">Championship Stages.</span>
//               </h2>
//             </InViewReveal>

//             <InViewReveal delay={200}>
//               <p className="mt-4 text-sm leading-relaxed text-[#5B5B5B] md:text-base">
//                 From WSF-accredited PSA squash complexes and FIBA World Cup halls to FIH hockey pitches and Olympic
//                 aquatic venues—our installations power official national and international competitions.
//               </p>
//             </InViewReveal>
//           </div>

//           <InViewReveal delay={250}>
//             <div className="flex flex-wrap items-center gap-5">
//               {/* Stage indicator */}
//               <div className="hidden items-center gap-3 sm:flex">
//                 <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/40">
//                   {String(n).padStart(2, '0')} Official Venues
//                 </span>
//                 <div role="group" aria-label="Choose venue on stage" className="flex items-center gap-1.5">
//                   {ALL_IDS.map((id, i) => {
//                     const on = id === centerId;
//                     return (
//                       <button
//                         key={id}
//                         type="button"
//                         onClick={() => promote(id)}
//                         aria-label={`Show venue ${i + 1}`}
//                         aria-pressed={on}
//                         className="group grid h-5 place-items-center focus-visible:outline-none"
//                       >
//                         <span
//                           className={`block h-1 rounded-full transition-all duration-500 group-focus-visible:ring-2 group-focus-visible:ring-black/50 ${
//                             on ? 'w-8 bg-black' : 'w-4 bg-black/20 group-hover:bg-black/45'
//                           }`}
//                         />
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//               <Link
//                 href="/projects"
//                 className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-black shadow-sm transition-all hover:border-black hover:bg-black hover:text-white"
//               >
//                 Explore All Venues
//                 <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </Link>
//             </div>
//           </InViewReveal>
//         </div>

//         {/* The bracket */}
//         <div
//           ref={bracketRef}
//           style={treeStyle}
//           className="mt-10 flex flex-col gap-4 lg:grid lg:items-stretch lg:gap-0 lg:[grid-template-columns:var(--cols)]"
//         >
//           {leftItems.length > 0 && (
//             <>
//               <ul
//                 style={{ '--k': leftItems.length } as CSSProperties}
//                 className="order-2 flex flex-col gap-4 lg:order-none lg:grid lg:min-h-[calc(var(--k)*170px)] lg:gap-0 lg:[grid-template-rows:repeat(var(--k),minmax(0,1fr))]"
//               >
//                 {leftItems.map((item) => (
//                   <VenueMatch
//                     key={item.id}
//                     item={item}
//                     position={ALL_IDS.indexOf(item.id) + 1}
//                     side="l"
//                     onLit={setHoverId}
//                     onPromote={promote}
//                   />
//                 ))}
//               </ul>
//               <Connector items={leftItems} side="l" lit={litId} />
//             </>
//           )}

//           <div className="order-1 lg:order-none">
//             <StageVenue key={center.id} item={center} position={ALL_IDS.indexOf(center.id) + 1} total={n} />
//           </div>

//           {rightItems.length > 0 && (
//             <>
//               <Connector items={rightItems} side="r" lit={litId} />
//               <ul
//                 style={{ '--k': rightItems.length } as CSSProperties}
//                 className="order-3 flex flex-col gap-4 lg:order-none lg:grid lg:min-h-[calc(var(--k)*170px)] lg:gap-0 lg:[grid-template-rows:repeat(var(--k),minmax(0,1fr))]"
//               >
//                 {rightItems.map((item) => (
//                   <VenueMatch
//                     key={item.id}
//                     item={item}
//                     position={ALL_IDS.indexOf(item.id) + 1}
//                     side="r"
//                     onLit={setHoverId}
//                     onPromote={promote}
//                   />
//                 ))}
//               </ul>
//             </>
//           )}
//         </div>
//       </Container>
//     </section>
//   );
// }


