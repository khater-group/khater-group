import { ArrowUpRight, Leaf, Lightbulb, Smile } from 'lucide-react';
import CountUpNumber from '@/components/atoms/CountUpNumber';
import { InViewReveal } from '@/components/atoms/GsapReveal';
import SectionBackgroundVideo from '@/components/atoms/SectionBackgroundVideo';
import { getPageCopy } from '@/constants/pagesTranslations';
import { getServerLang } from '@/lib/i18n-server';

const CONTACT_HREF = '/contact';
const VIDEO_SRC = '/videos/commitment.mp4';
const VIDEO_OPACITY = 0.18;

const PRIORITY_ICONS = [Leaf, Lightbulb, Smile];
const PROOF_NUMBERS = [
  { value: 40, suffix: '+' },
  { value: 100, suffix: '+' },
  { value: 21, suffix: '' },
];

export default async function OurCommitment() {
  const lang = await getServerLang();
  const c = getPageCopy(lang).aboutPage;

  return (
    <section className="relative isolate overflow-hidden bg-white py-20 text-black lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <InViewReveal>
            <h2 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              {c.commitmentLead} <span className="font-medium text-black/50">{c.commitmentAccent}</span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-black/80">{c.commitmentP1}</p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-black/80">{c.commitmentP2}</p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-black/80">
              {c.commitmentP3Prefix} <strong className="font-semibold text-black">{c.commitmentP3Brand}</strong>
              {c.commitmentP3Suffix}
            </p>

            <ul className="mt-12 border-t border-black/15">
              {c.commitmentPriorities.map((title, i) => {
                const Icon = PRIORITY_ICONS[i];
                return (
                  <li
                    key={title}
                    className="group flex items-center gap-5 border-b border-black/15 py-5 transition duration-300 hover:bg-black/[0.03]"
                  >
                    <span className="w-7 font-mono text-xs tabular-nums text-black/30 transition duration-300 group-hover:text-black/60">
                      0{i + 1}
                    </span>
                    <span className="flex-1 text-xl font-light tracking-tight text-black/50 transition duration-300 group-hover:text-black sm:text-2xl">
                      {title}
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/20 text-black/60 transition duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                      <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </li>
                );
              })}
            </ul>
          </InViewReveal>

          <InViewReveal delay={150}>
            <div className="relative isolate overflow-hidden rounded-3xl border border-black/10 bg-neutral-50 p-8 sm:p-10">
              <SectionBackgroundVideo src={VIDEO_SRC} opacity={VIDEO_OPACITY} />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-50/70 via-neutral-50/30 to-neutral-50/80"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10">
                  {PROOF_NUMBERS.map(({ value, suffix }, i) => {
                    const label = c.commitmentStats[i];
                    return (
                      <div key={label} className="bg-white/75 px-3 py-6 text-center sm:px-5">
                        <p className="text-3xl font-light tracking-tight tabular-nums sm:text-4xl">
                          <CountUpNumber to={value} suffix={suffix} duration={1800} />
                        </p>
                        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/45 rtl:tracking-normal sm:text-[11px] sm:tracking-[0.18em]">
                          {label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <h3 className="mt-10 text-2xl font-light tracking-tight sm:text-3xl">{c.commitmentCtaHeading}</h3>
                <p className="mt-4 max-w-md text-base leading-8 text-black/60">{c.commitmentCtaText}</p>

                <a
                  href={CONTACT_HREF}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-black py-3 ps-7 pe-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition duration-300 hover:bg-black/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black rtl:tracking-normal"
                >
                  {c.commitmentCtaButton}
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-black">
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                    />
                  </span>
                </a>
              </div>
            </div>
          </InViewReveal>
        </div>
      </div>
    </section>
  );
}
