'use client';

import { useState } from 'react';
import { Award, Globe, HardHat, Plus } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getPageCopy } from '@/constants/pagesTranslations';

const PILLAR_ICONS = [Award, HardHat, Globe];

export default function WhoWeArePillars() {
  const { lang } = useLanguage();
  const pillars = getPageCopy(lang).aboutPage.pillars;
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 border-t border-white/15">
      {pillars.map(({ id, title, text, tag }, i) => {
        const Icon = PILLAR_ICONS[i];
        const open = active === i;

        return (
          <div key={id} className="border-b border-white/15">
            <button
              type="button"
              onClick={() => setActive(open ? -1 : i)}
              aria-expanded={open}
              className="group flex w-full items-center gap-5 py-5 text-start"
            >
              <span
                className={`w-7 font-mono text-xs tabular-nums transition duration-300 ${
                  open ? 'text-white' : 'text-white/30 group-hover:text-white/60'
                }`}
              >
                0{i + 1}
              </span>

              <span
                className={`flex-1 text-xl font-light tracking-tight transition duration-300 sm:text-2xl ${
                  open ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                }`}
              >
                {title}
              </span>

              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition duration-300 ${
                  open
                    ? 'border-white bg-white text-black'
                    : 'border-white/20 text-white/60 group-hover:border-white/50 group-hover:text-white'
                }`}
              >
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <Plus
                size={16}
                aria-hidden="true"
                className={`shrink-0 text-white/40 transition duration-300 ${open ? 'rotate-45 text-white' : ''}`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-7 pl-12 pr-4 sm:pr-16">
                  <p className="max-w-lg text-sm leading-7 text-white/60">{text}</p>
                  <p className="mt-4 inline-flex rounded-full border border-white/20 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/70">
                    {tag}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
