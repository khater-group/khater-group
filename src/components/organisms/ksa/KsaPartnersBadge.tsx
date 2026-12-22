'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import sportsMarkMain from '@/assets/logos/khater-sports-main.png';
import sportsMarkTriangle from '@/assets/logos/khater-sports-triangle.png';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';

export default function KsaPartnersBadge() {
  const { lang, dir } = useLanguage();
  const t = getTranslations(lang);
  const mainRef = useRef<HTMLImageElement | null>(null);

  const spin = () => {
    const el = mainRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (gsap.isTweening(el)) return;
    gsap.fromTo(
      el,
      { rotation: 0 },
      { rotation: 360, duration: 1.3, ease: 'power3.inOut', transformOrigin: '39% 49%' }
    );
  };

  return (
    <div
      dir={dir}
      data-badge
      tabIndex={0}
      role="img"
      aria-label="Khater Sports, KSA, Saudi Arabia"
      onMouseEnter={spin}
      onFocus={spin}
      onClick={spin}
      className="relative z-10 flex cursor-pointer items-center gap-2 px-5 py-6 outline-none focus-visible:ring-2 focus-visible:ring-[#B3B3B3] lg:px-12"
    >
      <span className="relative block h-20 w-12 shrink-0 lg:h-[68px] lg:w-20">
        <img
          ref={mainRef}
          src={resolveAssetSrc(sportsMarkMain)}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
          style={{ transformOrigin: '39% 49%' }}
        />
        <img
          src={resolveAssetSrc(sportsMarkTriangle)}
          alt=""
          className="absolute inset-0 h-full w-full object-contain"
        />
      </span>
      <span className="block text-start">
        <span className="block text-[20px] font-semibold uppercase leading-[0.95] tracking-[-0.02em] text-white rtl:tracking-normal lg:text-[24px]">
          {t.ksaHome.partnersBadgeTop}
          <br />
          {t.ksaHome.partnersBadgeBottom}
        </span>
        <span className="mt-2 block whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3] rtl:tracking-normal lg:text-[11px]">
          {t.ksaHome.partnersCountry}
        </span>
      </span>
    </div>
  );
}
