import { getTranslations } from '@/constants/translations';
import { getServerLang } from '@/lib/i18n-server';
import NetworkHeroClient from './NetworkHeroClient';

const CATALOG_PATHS = {
  en: '/catalogs/khater-catalog-en.pdf',
  ar: '/catalogs/khater-catalog-ar.pdf',
} as const;

export default async function AboutSection() {
  const lang = await getServerLang();
  const t = getTranslations(lang);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-[#050505] px-6 py-16 text-white md:px-12 md:py-20 lg:px-20"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-10">
        {/* About text (Server Component for SEO) */}
        <div className="max-w-[560px]">
          <h2
            id="about-heading"
            className="text-4xl font-medium leading-none tracking-[-0.04em] rtl:tracking-normal md:text-5xl"
          >
            {t.egHome.aboutLead}
          </h2>

          <div className="mt-5 flex items-end gap-5 border-b border-white/20 pb-8">
            <span className="text-[clamp(112px,16vw,190px)] font-medium leading-[0.76] tracking-[-0.09em]">
              40
            </span>

            <p className="max-w-[240px] pb-2 text-base leading-6 text-white/70 md:pb-3 md:text-lg md:leading-7">
              {t.egHome.aboutYearsDesc}
            </p>
          </div>

          <div className="mt-8 space-y-5 text-base leading-7 text-white/70 md:text-lg md:leading-8">
            <p>{t.egHome.aboutP1}</p>

            <p>{t.egHome.aboutP2}</p>
          </div>

          <a
            href={CATALOG_PATHS[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-5 border-b border-white/70 pb-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors hover:text-white/65 rtl:tracking-normal"
          >
            {t.egHome.aboutCta}
            <span
              aria-hidden="true"
              className="inline-block text-xl transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        {/* Network hero interactive diagram */}
        <NetworkHeroClient />
      </div>
    </section>
  );
}
