import KsaAboutShell from '@/components/organisms/ksa/KsaAboutShell';
import KsaPitchFloor from '@/components/organisms/ksa/KsaPitchFloor';
import { KSA_PRINCIPLES, KSA_SKYLINE_IMG, KSA_STATS } from '@/constants/ksaData';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';

export default async function KsaAbout() {
  const lang = await getServerLang();
  const t = getTranslations(lang);
  const isAr = lang === 'ar';

  const numeralClass = `absolute ${
    isAr ? 'left-3 lg:left-6' : 'right-3 lg:right-6'
  } top-2 select-none whitespace-nowrap text-[30vw] font-semibold leading-none tracking-[-0.06em] sm:text-[22vw] lg:top-4 lg:text-[13vw] xl:text-[11rem]`;

  const skylineClipClass = isAr
    ? 'relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[58%] lg:[clip-path:polygon(0_0,84%_0,100%_100%,0_100%)]'
    : 'relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]';

  return (
    <KsaAboutShell>
      <KsaPitchFloor />

      {/* Skyline cutout */}
      <div className={skylineClipClass}>
        <div data-open className="absolute inset-0 overflow-hidden bg-brand-black">
          <img
            data-photo
            src={resolveAssetSrc(KSA_SKYLINE_IMG)}
            alt="Sports equipment in front of an arena and the Riyadh skyline"
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-110 object-cover object-[76%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
          />

          {/* Giant KSA: white outline always visible, red fill follows the scroll */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" dir="ltr">
            <span
              className={`${numeralClass} text-transparent`}
              style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)' }}
            >
              KSA
            </span>
            <span data-numeral-fill className={`${numeralClass} text-sports-light`}>
              KSA
            </span>
          </div>
        </div>
      </div>

      {/* Server-rendered SEO copy + Mission & Vision + Scoreboard */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pb-12 pt-12 sm:px-8 lg:px-12 lg:pb-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p
              data-copy
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal"
            >
              <span className="h-px w-10 bg-sports-light" aria-hidden="true" />
              {t.ksaHome.aboutEyebrow}
            </p>
            <h2
              data-copy
              id="ksa-about-title"
              className="mt-4 text-3xl font-light leading-[1.06] tracking-[-0.04em] rtl:tracking-normal sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
            >
              {t.ksaHome.aboutTitleLead}{' '}
              <span className="font-medium text-black/55">{t.ksaHome.aboutTitleAccent}</span>
            </h2>
            <p
              data-copy
              className="mt-6 max-w-xl text-base font-light leading-relaxed text-black/70 md:text-lg"
            >
              {t.ksaHome.aboutBody}
            </p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {KSA_PRINCIPLES.map((item) => {
              const p = t.ksaHome.principles[item.title] ?? item;
              return (
                <div
                  data-copy
                  key={item.title}
                  className="relative border-t-2 border-sports-light bg-white/90 p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-6"
                >
                  <dt className="text-base font-semibold tracking-tight text-brand-black">
                    {p.title}
                  </dt>
                  <dd className="mt-2.5 text-sm font-light leading-relaxed text-black/70">
                    {p.text}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div data-board className="mt-12 grid grid-cols-3 bg-brand-black text-white lg:mt-16">
          {KSA_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-3 py-5 sm:px-6 sm:py-6 ${i > 0 ? 'border-s border-sports-light' : ''}`}
            >
              <p
                data-count
                data-from={stat.from}
                data-to={stat.value}
                data-suffix={stat.suffix}
                className="text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-4xl md:text-5xl"
              >
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-silver rtl:tracking-normal sm:text-xs">
                {t.ksaHome.stats[stat.label] ?? stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </KsaAboutShell>
  );
}
