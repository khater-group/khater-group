import fifaLogo from '@/assets/businesses/sports/federations/fifa.svg';
import fihLogo from '@/assets/businesses/sports/federations/fih.svg';
import itfLogo from '@/assets/businesses/sports/federations/itf.svg';
import athleticsLogo from '@/assets/businesses/sports/federations/world_athletics.svg';
import fibaLogo from '@/assets/businesses/sports/federations/fiba.svg';
import squashLogo from '@/assets/businesses/sports/federations/world_squash.svg';
import aquaticsLogo from '@/assets/businesses/sports/federations/world_aquatics.svg';
import dinEnLogo from '@/assets/businesses/sports/federations/din_en.svg';
import isoLogo from '@/assets/businesses/sports/federations/iso.svg';
import HoverVideoCard from '@/components/atoms/HoverVideoCard';
import { resolveAssetSrc, type AssetSource } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';

interface FederationCert {
  id: string;
  logo: AssetSource;
  name: string;
  nameAr: string;
  subtitle: string;
  subtitleAr: string;
  scope: string;
  scopeAr: string;
  benchmark: string;
  benchmarkAr: string;
  text: string;
  textAr: string;
}

const CERTIFICATIONS: FederationCert[] = [
  {
    id: 'fifa',
    logo: fifaLogo,
    name: 'FIFA Quality & Quality Pro',
    nameAr: 'اعتماد FIFA Quality و Quality Pro',
    subtitle: 'Football Turf Quality Programme',
    subtitleAr: 'برنامج جودة ملاعب كرة القدم',
    scope: 'Synthetic, Natural & Hybrid Turf',
    scopeAr: 'نجيل صناعي وطبيعي وهجين',
    benchmark: 'FIFA Certified Stadiums',
    benchmarkAr: 'استادات معتمدة من الفيفا',
    text: 'Certified venue contractor for AFCON stadiums meeting strict FIFA Quality & Quality Pro standards.',
    textAr: 'مقاول معتمد لملاعب واستادات كأس الأمم الأفريقية وفق أدق معايير الجودة والاعتماد من الفيفا.',
  },
  {
    id: 'world-athletics',
    logo: athleticsLogo,
    name: 'World Athletics (IAAF)',
    nameAr: 'الاتحاد الدولي لألعاب القوى (World Athletics)',
    subtitle: 'IAAF Certified Track Facilities',
    subtitleAr: 'منشآت ومضامير معتمدة من IAAF',
    scope: 'Athletics Tracks & Field Systems',
    scopeAr: 'مضامير الجري وأنظمة الميدان',
    benchmark: 'Class 1 & Class 2 Facilities',
    benchmarkAr: 'منشآت الفئة الأولى والثانية',
    text: 'IAAF-approved competition polyurethane track systems and certified stadium equipment.',
    textAr: 'أنظمة مضامير بولي يوريثان معتمدة للبطولات الدولية وتجهيزات استادات مطابقة لاشتراطات الاتحاد الدولي.',
  },
  {
    id: 'fiba',
    logo: fibaLogo,
    name: 'FIBA Level 1 & Level 2',
    nameAr: 'اعتماد FIBA المستوى الأول والثاني',
    subtitle: 'Basketball Flooring & Venues',
    subtitleAr: 'أرضيات وصالات كرة السلة',
    scope: 'Hardwood Maple & Parquet',
    scopeAr: 'باركيه خشبي وميبل صلب',
    benchmark: 'FIBA Tournament Standard',
    benchmarkAr: 'معيار بطولات FIBA',
    text: 'Accredited indoor maple and parquet flooring delivering area-elastic shock absorption.',
    textAr: 'أرضيات داخلية معتمدة من خشب الميبل والباركيه بمرونة سطحية فائقة وامتصاص مثالي للصدمات.',
  },
  {
    id: 'itf',
    logo: itfLogo,
    name: 'ITF Classified Systems',
    nameAr: 'أنظمة مصنفة من الاتحاد الدولي للتنس (ITF)',
    subtitle: 'International Tennis Federation',
    subtitleAr: 'الاتحاد الدولي للتنس',
    scope: 'Cushioned Acrylic & Clay',
    scopeAr: 'أكريليك مبطن وأرضيات رملية',
    benchmark: 'Court Pace Rating 1 - 5',
    benchmarkAr: 'تصنيف سرعة الملعب (CPR 1–5)',
    text: 'Championship tennis surfaces calibrated strictly to ITF Court Pace Ratings (CPR 1–5).',
    textAr: 'أسطح ملاعب تنس للبطولات معايرة بدقة وفق تصنيف سرعة الملعب المعتمد من الاتحاد الدولي للتنس.',
  },
  {
    id: 'fih',
    logo: fihLogo,
    name: 'FIH Quality Programme',
    nameAr: 'برنامج جودة الاتحاد الدولي للهوكي (FIH)',
    subtitle: 'International Hockey Federation',
    subtitleAr: 'الاتحاد الدولي للهوكي',
    scope: 'Field Hockey Turf & Sub-base',
    scopeAr: 'نجيل هوكي الميدان وطبقات الأساس',
    benchmark: 'FIH Category 4 Certified',
    benchmarkAr: 'معتمد من FIH — الفئة الرابعة',
    text: 'Field hockey arenas certified under the FIH Quality Programme for Category 4 turf.',
    textAr: 'ملاعب هوكي ميدان معتمدة ضمن برنامج الجودة من الاتحاد الدولي للهوكي لأنظمة الفئة الرابعة.',
  },
  {
    id: 'world-squash',
    logo: squashLogo,
    name: 'WSF Accredited Materials',
    nameAr: 'مواد معتمدة من الاتحاد الدولي للإسكواش (WSF)',
    subtitle: 'World Squash Federation',
    subtitleAr: 'الاتحاد الدولي للإسكواش',
    scope: 'Court Panels & Glass Walls',
    scopeAr: 'ألواح الملاعب والجدران الزجاجية',
    benchmark: 'WSF Accredited Component',
    benchmarkAr: 'مكونات معتمدة من WSF',
    text: 'Accredited squash courts constructed with WSF-certified Rebound plaster and glass walls.',
    textAr: 'ملاعب إسكواش معتمدة منفذة ببلاستر Rebound وألواح زجاجية حاصلة على اعتماد الاتحاد الدولي للإسكواش.',
  },
  {
    id: 'world-aquatics',
    logo: aquaticsLogo,
    name: 'World Aquatics (FINA)',
    nameAr: 'الاتحاد الدولي للسباحة (World Aquatics / FINA)',
    subtitle: 'Olympic Competition Facilities',
    subtitleAr: 'منشآت المنافسات الأولمبية',
    scope: 'Olympic Swimming Pools',
    scopeAr: 'حمامات سباحة أولمبية',
    benchmark: '50m & 25m Competition Grade',
    benchmarkAr: 'مقاسات بطولات 50م و25م',
    text: 'Olympic swimming complexes built to World Aquatics (FINA) dimensional competition standards.',
    textAr: 'مجمعات سباحة أولمبية منفذة بدقة وفق الأبعاد والمعايير التنافسية للاتحاد الدولي للسباحة.',
  },
  {
    id: 'din-en',
    logo: dinEnLogo,
    name: 'EN & DIN European Standards',
    nameAr: 'المعايير الأوروبية EN و DIN',
    subtitle: 'European Surfacing Norms',
    subtitleAr: 'مواصفات الأسطح الرياضية الأوروبية',
    scope: 'EN 14877 & EN 15330 Certification',
    scopeAr: 'شهادات EN 14877 و EN 15330',
    benchmark: 'CEN / DIN Verified Compliance',
    benchmarkAr: 'توافق معتمد من CEN / DIN',
    text: 'European safety compliance governing slip resistance, shock absorption, and durability.',
    textAr: 'امتثال كامل لمعايير السلامة الأوروبية الخاصة بمقاومة الانزلاق وامتصاص الصدمات والمتانة.',
  },
  {
    id: 'iso',
    logo: isoLogo,
    name: 'ISO Certified Systems',
    nameAr: 'أنظمة إدارة معتمدة بشهادات ISO',
    subtitle: 'Quality, Environment & Safety',
    subtitleAr: 'الجودة والبيئة والسلامة المهنية',
    scope: 'ISO 9001 · ISO 14001 · ISO 45001',
    scopeAr: 'ISO 9001 · ISO 14001 · ISO 45001',
    benchmark: 'Audited Turnkey Compliance',
    benchmarkAr: 'امتثال متكامل ومراجَع للتسليم',
    text: 'Certified management systems governing engineering quality assurance, environmental practices, and on-site safety.',
    textAr: 'أنظمة إدارة معتمدة تحكم ضمان الجودة الهندسية والممارسات البيئية والسلامة المهنية في مواقع التنفيذ.',
  },
];

export default async function SportsCertifications() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <section
      id="certifications"
      aria-label={isAr ? 'اعتمادات الاتحادات الرياضية الدولية' : 'International Sports Federations Certifications'}
      className="relative border-t border-black/10 bg-[#FAFAFA] py-16 text-brand-black sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-10 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-light tracking-tight text-brand-black sm:text-3xl lg:text-4xl">
              {isAr ? (
                <>
                  معتمدون من{' '}
                  <span className="font-medium text-black/50">الاتحادات الرياضية الدولية</span>
                </>
              ) : (
                <>
                  Certified by International{' '}
                  <span className="font-medium text-black/50">Sports Federations</span>
                </>
              )}
            </h2>
          </div>

          <p className="max-w-md text-base font-light leading-relaxed text-black/70">
            {isAr
              ? 'كل ملعب رياضي ومضمار جري وصالة منافسات تنفذها خاطر سبورتس مصممة ومبنية وفق معايير الاتحادات الرياضية الدولية.'
              : 'Every sports surface, running track, and competition arena engineered by Khater Sports is designed and constructed strictly compliant with international federation standards.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => {
            const name = isAr ? cert.nameAr : cert.name;
            const subtitle = isAr ? cert.subtitleAr : cert.subtitle;
            const scope = isAr ? cert.scopeAr : cert.scope;
            const text = isAr ? cert.textAr : cert.text;
            const benchmark = isAr ? cert.benchmarkAr : cert.benchmark;

            return (
              <HoverVideoCard
                key={cert.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/30 hover:shadow-[0_15px_35px_-15px_rgba(0,0,0,0.12)]"
              >
                <div className="relative z-10">
                  <div className="flex h-10 items-center justify-start border-b border-black/[0.06] pb-3">
                    <img
                      src={resolveAssetSrc(cert.logo)}
                      alt={name}
                      className="max-h-8 max-w-[110px] object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="mt-3">
                    <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-brand-black transition-colors group-hover:text-black sm:text-base">
                      {name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-sports-light">
                      {subtitle}
                    </p>
                  </div>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-black/10 bg-black/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-black/70 backdrop-blur-[2px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sports-light" />
                    <span className="truncate">{scope}</span>
                  </div>

                  <p className="mt-2.5 text-xs font-light leading-relaxed text-black/70">
                    {text}
                  </p>
                </div>

                <div className="relative z-10 mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3 text-[11px] text-[#5B5B5B]">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-black/60 rtl:tracking-normal">
                    {benchmark}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-black/20 transition-colors group-hover:bg-sports-light" />
                </div>
              </HoverVideoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
