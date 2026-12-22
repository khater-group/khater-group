import { GsapStaggerSection } from '@/components/atoms/GsapReveal';
import { PROJECTS_METRICS } from '@/constants/projectsData';
import { getServerLang } from '@/lib/i18n-server';

const AR_METRIC_LABELS: Record<string, string> = {
  'Years of Heritage': 'عاماً من الخبرة',
  'Specialized Sectors': 'قطاعات متخصصة',
  'Landmark Projects': 'مشروعاً بارزاً',
  'Certified Partners': 'شريكاً معتمداً',
  'Delivered Projects': 'مشروعاً منفذاً',
  'Governorates Covered': 'محافظة مغطاة',
  'Business Sectors': 'قطاعات أعمال',
  'Global Partners': 'شريكاً عالمياً',
};

export default async function ProjectsMetricsBar() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <GsapStaggerSection
      ariaLabel="Khater Group Project Metrics"
      selector=".metric-item"
      fromY={20}
      duration={0.6}
      stagger={0.08}
      start="top 85%"
      className="border-b border-[#B3B3B3]/40 bg-white py-8 text-black"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:divide-x rtl:sm:divide-x-reverse sm:divide-[#B3B3B3]/40">
          {PROJECTS_METRICS.map((metric) => (
            <div key={metric.label} className="metric-item flex flex-col items-center px-4 text-center">
              <dd className="text-3xl font-light tracking-tight text-black sm:text-4xl lg:text-5xl">
                {metric.value}
              </dd>
              <dt className="mt-1.5 text-xs font-light uppercase tracking-wider text-[#5B5B5B] rtl:tracking-normal">
                {isAr ? AR_METRIC_LABELS[metric.label] ?? metric.label : metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </GsapStaggerSection>
  );
}
