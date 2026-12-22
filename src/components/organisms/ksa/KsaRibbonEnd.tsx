'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ribbonTile from '@/assets/ksa/ksa-ribbon-tile.webp';
import { resolveAssetSrc } from '@/lib/assets';

gsap.registerPlugin(ScrollTrigger);

const TILE_RATIO = 600 / 163; // tile width / height
const FLOW_SECONDS = 18; // time for the ribbon to move by one tile (higher = slower). Set to 0 for a fully static ribbon.

/** Straight Saudi-flag ribbon to close the page. Unfurls from the centre, then flows slowly. */
export default function KsaRibbonEnd() {
  const rootRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { clipPath: 'inset(0% 50% 0% 50%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.8,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: root, start: 'top 94%', once: true },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} aria-hidden="true" className="relative w-full overflow-hidden bg-white md:pt-10 sm:pt-4">
      <style>{`
        .ksa-ribbon { --h: clamp(60px, 5.5vw, 112px); --tile: calc(var(--h) * ${TILE_RATIO.toFixed(4)}); height: var(--h);
          background-repeat: repeat-x; background-size: auto 100%; }
        .ksa-ribbon--flow { animation: ksa-ribbon-flow ${FLOW_SECONDS}s linear infinite; }
        @keyframes ksa-ribbon-flow { from { background-position-x: 0; } to { background-position-x: calc(var(--tile) * -1); } }
        @media (prefers-reduced-motion: reduce) { .ksa-ribbon--flow { animation: none; } }
      `}</style>
      <div
        ref={barRef}
        className={`ksa-ribbon ${FLOW_SECONDS > 0 ? 'ksa-ribbon--flow' : ''}`}
        style={{ backgroundImage: `url(${resolveAssetSrc(ribbonTile)})` }}
      />
    </section>
  );
}