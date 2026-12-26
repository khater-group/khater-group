import { getPageCopy } from '@/constants/pagesTranslations';
import { getServerLang } from '@/lib/i18n-server';
import WhoWeArePillars from './WhoWeArePillars';
import WhoWeAreYearWheel from './WhoWeAreYearWheel';

export default async function WhoWeAre() {
  const lang = await getServerLang();
  const c = getPageCopy(lang).aboutPage;

  return (
    <section className="relative isolate overflow-hidden bg-black py-20 text-white lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Text column (Server Component for SEO) */}
          <div>
            <h2 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
              {c.whoWeAreLead} <span className="font-medium text-white/60">{c.whoWeAreAccent}</span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/80">
              {c.whoP1Prefix} <strong className="font-semibold text-white">1987</strong>
              {c.whoP1Suffix}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">{c.whoP2}</p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">{c.whoP3}</p>

            <WhoWeArePillars />
          </div>

          {/* Year wheel */}
          <WhoWeAreYearWheel />
        </div>
      </div>
    </section>
  );
}
