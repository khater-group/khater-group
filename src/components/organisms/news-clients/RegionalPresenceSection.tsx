import { Handshake, MapPin } from 'lucide-react';
import { GsapStaggerSection } from '@/components/atoms/GsapReveal';
import { REGIONAL_PRESENCE } from '@/constants/newsClientsData';
import { REGIONAL_PRESENCE_AR } from '@/constants/newsClientsTranslations';
import { getServerLang } from '@/lib/i18n-server';

export default async function RegionalPresenceSection() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';
  const { exclusiveAgent } = REGIONAL_PRESENCE;

  return (
    <GsapStaggerSection
      id="regional-presence"
      ariaLabel="Regional Footprint, Direct Offices and Exclusive KSA Local Agent"
      selector=".regional-reveal"
      fromY={24}
      duration={0.7}
      stagger={0.1}
      start="top 80%"
      className="relative bg-white py-14 text-black lg:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="regional-reveal grid items-end gap-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-light tracking-tight text-black sm:text-4xl lg:text-5xl">
              {isAr ? (
                <>
                  مصر والمملكة العربية السعودية{' '}
                  <span className="font-medium text-[#5B5B5B]">وما بعدها</span>
                </>
              ) : (
                <>
                  Egypt, Saudi Arabia{' '}
                  <span className="font-medium text-[#5B5B5B]">&amp; Beyond</span>
                </>
              )}
            </h2>
          </div>
          <p className="text-sm font-light leading-relaxed text-[#5B5B5B] sm:text-base lg:col-span-5">
            {isAr
              ? 'حضور هندسي وميداني متكامل في مصر والمملكة العربية السعودية وأسواق الشرق الأوسط وأفريقيا.'
              : REGIONAL_PRESENCE.summary}
          </p>
        </div>

        <dl className="regional-reveal mt-10 grid grid-cols-2 gap-y-8 border-y border-[#B3B3B3] py-8 lg:grid-cols-4">
          {REGIONAL_PRESENCE.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-0 lg:px-6 ${
                i > 0 ? 'lg:border-s lg:border-[#B3B3B3]' : 'lg:ps-0'
              } ${i % 2 === 1 ? 'ps-5' : ''}`}
            >
              <dd className="text-4xl font-light tracking-tight text-black sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-xs font-light leading-snug text-[#5B5B5B]">
                {isAr ? REGIONAL_PRESENCE_AR.stats[i] ?? stat.label : stat.label}
              </dt>
            </div>
          ))}
        </dl>

        <ul className="mt-2">
          {REGIONAL_PRESENCE.offices.map((office, i) => {
            const arOffice = isAr ? REGIONAL_PRESENCE_AR.offices[i] : undefined;
            return (
              <li
                key={office.entity}
                className="regional-reveal grid grid-cols-1 gap-2 border-b border-[#B3B3B3] py-5 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="md:col-span-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-black rtl:tracking-normal">
                    {arOffice?.role ?? office.role}
                  </span>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-[#5B5B5B] rtl:tracking-normal">
                    {arOffice?.country ?? office.country}
                  </p>
                </div>
                <h3 className="text-lg font-medium text-black md:col-span-4">
                  {arOffice?.entity ?? office.entity}
                </h3>
                <p className="flex items-start gap-1.5 text-xs font-light leading-relaxed text-[#5B5B5B] md:col-span-5 md:text-sm">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#5B5B5B]" />
                  <span>{arOffice?.address ?? office.address}</span>
                </p>
              </li>
            );
          })}

          <li className="regional-reveal mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-black p-5 text-white md:grid-cols-12 md:items-center md:gap-6 md:p-6">
            <div className="md:col-span-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-black rtl:tracking-normal">
                <Handshake size={13} />
                {isAr ? REGIONAL_PRESENCE_AR.exclusiveAgent.badge : exclusiveAgent.badge}
              </span>
            </div>
            <div className="md:col-span-4">
              <h3 className="text-lg font-semibold text-white">
                {isAr ? REGIONAL_PRESENCE_AR.exclusiveAgent.name : exclusiveAgent.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#B3B3B3]">
                {isAr
                  ? REGIONAL_PRESENCE_AR.exclusiveAgent.legalEntity
                  : exclusiveAgent.legalEntity || 'Advanced Sports Technologies for Projects Co.'}
              </p>
            </div>
            <p className="text-xs font-light leading-relaxed text-[#B3B3B3] md:col-span-5 md:text-sm">
              {isAr ? REGIONAL_PRESENCE_AR.exclusiveAgent.description : exclusiveAgent.description}
            </p>
          </li>
        </ul>
      </div>
    </GsapStaggerSection>
  );
}
