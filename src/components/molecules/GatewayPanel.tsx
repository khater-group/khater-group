'use client';

import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/LanguageProvider';
import type { GatewayRegionConfig, GatewaySide } from '@/constants/gatewayData';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';

interface GatewayPanelProps {
  region: GatewayRegionConfig;
  activeSide: GatewaySide | null;
  activeSlideIndex: number;
  prevSlideIndex: number | null;
  onEnter: (e: ReactPointerEvent<HTMLAnchorElement>) => void;
  onMove: (e: ReactPointerEvent<HTMLAnchorElement>) => void;
  onFocusPanel: () => void;
  onBlurPanel: () => void;
}

export default function GatewayPanel({
  region,
  activeSide,
  activeSlideIndex,
  prevSlideIndex,
  onEnter,
  onMove,
  onFocusPanel,
  onBlurPanel,
}: GatewayPanelProps) {
  const { lang, dir } = useLanguage();
  const t = getTranslations(lang);
  const isKsa = region.id === 'ksa';
  const countryLabel = isKsa ? t.gateway.ksaTag : t.gateway.egTag;
  const brandName = isKsa ? t.gateway.ksaName : t.gateway.egName;
  const dimmed = activeSide && activeSide !== region.id ? 'bg-black/85' : 'bg-black/60';
  const markFilterClass = region.invertMark ? 'brightness-0 invert' : '';
  const total = region.bgImages.length;
  const activeIdx = activeSlideIndex % total;
  const prevIdx = prevSlideIndex === null ? null : prevSlideIndex % total;

  return (
    <Link
      href={region.href}
      aria-label={region.ariaLabel}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onFocus={onFocusPanel}
      onBlur={onBlurPanel}
      style={
        {
          '--mx': region.defaultSpotlight.x,
          '--my': region.defaultSpotlight.y,
          '--panel-clip': region.clipVar,
        } as CSSProperties
      }
      className={`group relative isolate block min-h-[50svh] overflow-hidden bg-brand-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
        isKsa ? 'focus-visible:ring-sports-light' : 'focus-visible:ring-white'
      } lg:absolute lg:inset-0 lg:min-h-0 lg:[clip-path:var(--panel-clip)]`}
    >
      {/* Layer 0: Background slides (explicit z-0 keeps image strictly behind scrims at all times) */}
      <div
        data-bg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      >
        <div data-bg-zoom={region.id} className="relative h-full w-full will-change-transform">
          {region.bgImages.map((imgSrc, index) => {
            const isIncoming = index === activeIdx;
            const isOutgoing = prevIdx !== null && prevIdx !== activeIdx && index === prevIdx;
            const zLayer = isIncoming ? 'z-[2]' : isOutgoing ? 'z-[1]' : 'z-0';
            const visibilityClass = isIncoming
              ? 'opacity-100 transition-opacity duration-[1600ms] ease-in-out'
              : isOutgoing
                ? 'opacity-100'
                : 'opacity-0';

            return (
              <img
                key={index}
                src={resolveAssetSrc(imgSrc)}
                alt=""
                fetchPriority={index === 0 ? 'high' : 'auto'}
                loading="eager"
                decoding="sync"
                className={`absolute inset-0 h-full w-full object-cover object-center will-change-[opacity] ${zLayer} ${visibilityClass}`}
              />
            );
          })}
        </div>
      </div>

      {/* Layer 10: Permanent dark scrims + cursor spotlight + ghost code */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 transition-colors duration-700 ${dimmed}`} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.78)_0%,transparent_35%,rgba(0,0,0,0.88)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 [background:radial-gradient(520px_circle_at_var(--mx)_var(--my),rgba(255,255,255,0.16),transparent_62%)] group-hover:opacity-100"
      />
      <span
        data-ghost
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[3vw] z-10 hidden select-none font-semibold leading-none text-transparent lg:block lg:text-[17vw] ${
          isKsa ? 'left-3' : 'right-3'
        }`}
        style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.16)' }}
      >
        {region.ghostCode}
      </span>

      {/* Layer 20: Foreground typography & brand marks */}
      <div
        dir={dir}
        className={`relative z-20 mx-auto flex h-full min-h-[50svh] flex-col px-6 py-10 sm:px-10 sm:py-12 lg:min-h-0 lg:w-[min(42vw,36rem)] lg:px-0 lg:py-14 ${
          isKsa ? 'lg:ml-0 lg:pl-14' : 'lg:ml-auto lg:mr-0 lg:pr-14'
        }`}
      >
        {/* Top country eyebrow */}
        <div data-reveal className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className={`h-px w-8 transition-all duration-500 ease-out group-hover:w-14 ${
              isKsa ? 'bg-sports-light/85 group-hover:bg-sports-light' : 'bg-white/50 group-hover:bg-white'
            }`}
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-white/75 transition-colors duration-300 group-hover:text-white rtl:tracking-normal sm:text-xs">
            {countryLabel}
          </span>
        </div>

        {/* Vertically centered enlarged brand mark + title */}
        <div data-reveal className="my-auto flex items-center gap-5 py-8 sm:gap-6">
          <span aria-hidden="true" className={`relative block shrink-0 ${region.markAspectClass}`}>
            <img
              src={resolveAssetSrc(region.markMain)}
              alt=""
              className={`absolute inset-0 h-full w-full object-contain transition-transform duration-700 ease-out group-hover:rotate-[360deg] ${markFilterClass}`}
            />
            <img
              src={resolveAssetSrc(region.markTriangle)}
              alt=""
              className={`absolute inset-0 h-full w-full object-contain ${markFilterClass}`}
            />
          </span>
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.03em] text-white rtl:tracking-normal sm:text-5xl lg:text-[3.5rem]">
            {brandName}
          </h2>
        </div>
      </div>
    </Link>
  );
}
