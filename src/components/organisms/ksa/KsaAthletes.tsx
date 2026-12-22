import KsaAthletesStage from '@/components/organisms/ksa/KsaAthletesStage';
import { KSA_ATHLETES } from '@/constants/ksaData';
import { getTranslations } from '@/constants/translations';
import { getServerLang } from '@/lib/i18n-server';

export default async function KsaAthletes() {
  const lang = await getServerLang();
  const t = getTranslations(lang);

  return (
    <section
      id="ksa-athletes"
      aria-labelledby="ksa-athletes-title"
      className="relative overflow-hidden bg-white text-brand-black"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Server-rendered SEO copy */}
        <div className="pt-12 text-start sm:pt-14 lg:col-span-5 lg:pt-6">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
            <span className="h-px w-10 bg-sports-light" aria-hidden="true" />
            {t.ksaHome.athletesEyebrow}
          </p>

          <h2
            id="ksa-athletes-title"
            className="mt-5 text-3xl font-light leading-[1.06] tracking-[-0.04em] rtl:tracking-normal sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
          >
            {t.ksaHome.athletesTitleLead}{' '}
            <span className="font-medium text-black/55">{t.ksaHome.athletesTitleAccent}</span>
          </h2>

          <span
            className="mt-8 block h-px w-16 bg-sports-light"
            aria-hidden="true"
          />

          <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-black/70 md:text-lg">
            {t.ksaHome.athletesBody}
          </p>

          <ul className="sr-only" aria-label="Featured Saudi sports disciplines">
            {KSA_ATHLETES.map((a) => (
              <li key={a.id}>{a.name}</li>
            ))}
          </ul>
        </div>

        {/* Client Island: Saudi Flag Canvas & Athletes */}
        <KsaAthletesStage />
      </div>
    </section>
  );
}
