'use client';

import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { resolveAssetSrc, type AssetSource } from '@/lib/assets';

interface FloatingNavDivision {
  id: string;
  slug: string;
  name: string;
  logo: AssetSource;
  color: string;
}

const SHORT_LABELS: Record<string, { en: string; ar: string }> = {
  sports: { en: 'Sports', ar: 'سبورتس' },
  play: { en: 'Play', ar: 'بلاي' },
  scapes: { en: 'Scapes', ar: 'سكيبس' },
  tech: { en: 'Tech', ar: 'تيك' },
  aquatics: { en: 'Aquatics', ar: 'أكواتيكس' },
};

export default function ProjectsFloatingNav({
  divisions = [],
}: {
  divisions: FloatingNavDivision[];
}) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const [activeSlug, setActiveSlug] = useState(divisions[0]?.slug || 'sports');
  const [visible, setVisible] = useState(false);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeEl = itemRefs.current[activeSlug];
    if (!activeEl) return;
    activeEl.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeSlug]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setVisible(currentScrollY > 320);

      const offset = 160;
      for (let i = divisions.length - 1; i >= 0; i--) {
        const div = divisions[i];
        const el = document.getElementById(`projects-${div.slug}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            setActiveSlug(div.slug);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [divisions]);

  const scrollToDivision = (slug: string) => {
    const el = document.getElementById(`projects-${slug}`);
    if (!el) return;

    const navbarOffset = 96;
    const targetY = el.getBoundingClientRect().top + window.scrollY - navbarOffset;

    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  };

  return (
    <aside
      aria-label="Projects Sector Navigation"
      className={`fixed bottom-5 start-3 end-20 z-40 flex justify-center transition-all duration-500 ease-out md:inset-x-0 md:bottom-6 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <nav
        className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/10 bg-white/90 p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.22),0_4px_16px_rgba(0,0,0,0.06)] backdrop-blur-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1.5 sm:p-2"
      >
        {divisions.map((div) => {
          const isActive = activeSlug === div.slug;
          const shortLabel = SHORT_LABELS[div.slug]?.[isAr ? 'ar' : 'en'] ?? div.name;

          return (
            <button
              key={div.id}
              ref={(el) => {
                itemRefs.current[div.slug] = el;
              }}
              type="button"
              onClick={() => scrollToDivision(div.slug)}
              aria-label={div.name}
              aria-current={isActive ? 'true' : undefined}
              className={`group relative flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-300 sm:px-4 sm:py-2.5 ${
                isActive
                  ? 'bg-[#101010] text-white shadow-md'
                  : 'text-black/65 hover:bg-black/[0.05] hover:text-black'
              }`}
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors ${
                  isActive ? 'bg-white' : 'bg-black/[0.04] group-hover:bg-white'
                }`}
              >
                <img
                  src={resolveAssetSrc(div.logo)}
                  alt=""
                  className="h-4 w-4 object-contain"
                />
              </span>

              <span
                className={`whitespace-nowrap tracking-wide rtl:tracking-normal ${
                  isActive ? 'inline' : 'hidden sm:inline'
                }`}
              >
                {shortLabel}
              </span>

              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                  isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0 sm:hidden'
                }`}
                style={{ backgroundColor: div.color }}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
