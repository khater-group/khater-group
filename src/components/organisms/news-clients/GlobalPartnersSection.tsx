'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { GLOBAL_PARTNERS, PARTNER_CATEGORIES } from '@/constants/newsClientsData';
import { resolveAssetSrc } from '@/lib/assets';

import sportsLogo from '@/assets/logos/khater-sports.png';
import playLogo from '@/assets/logos/khater-play.png';
import scapesLogo from '@/assets/logos/khater-scapes.png';
import techLogo from '@/assets/logos/khater-tech.png';
import aquaticsLogo from '@/assets/logos/khater-aquatics.png';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const norm = (s: string) => String(s ?? '').trim().toLowerCase();
const isAll = (name: string) => norm(name) === 'all';

const getDivisionLogo = (division: string) => {
  if (division.includes('Tech')) return techLogo;
  if (division.includes('Aquatics')) return aquaticsLogo;
  if (division.includes('Play') && !division.includes('Sports')) return playLogo;
  if (division.includes('Scapes')) return scapesLogo;
  return sportsLogo;
};

const AR_CAT_LABELS: Record<string, string> = {
  All: 'الكل',
  'Flooring & Tracks': 'الأرضيات والمضامير',
  'Squash & Climbing': 'الإسكواش والتسلق',
  'Electronics & Timing': 'الإلكترونيات والتوقيت',
  'Aquatics & Pools': 'المسابح الأولمبية',
};

const AR_COUNTRIES: Record<string, string> = {
  Switzerland: 'سويسرا',
  'United States': 'الولايات المتحدة',
  Poland: 'بولندا',
  'United Kingdom': 'المملكة المتحدة',
  France: 'فرنسا',
  Austria: 'النمسا',
  Sweden: 'السويد',
  Spain: 'إسبانيا',
};

const AR_PARTNER_COPY: Record<string, { specialty: string; description: string }> = {
  Conica: {
    specialty: 'أرضيات مطاطية معتمدة من الاتحاد الدولي لألعاب القوى',
    description:
      'أنظمة بولي يوريثان ومطاط سويسرية الصنع لمضامير ألعاب القوى والملاعب متعددة الأغراض وفق أعلى معايير الاتحادات الرياضية الدولية.',
  },
  Prestige: {
    specialty: 'أنظمة ملاعب مبطنة بالمطاط الهندسي',
    description:
      'أنظمة أرضيات رياضية أمريكية مبطنة بالمطاط لحماية مفاصل اللاعبين، امتصاص الصدمات، وضمان ارتداد متجانس للكرة في المنافسات.',
  },
  'Star Gum': {
    specialty: 'أرضيات مطاطية رياضية متخصصة',
    description:
      'مصنّع أوروبي لأنظمة الأرضيات المطاطية الرياضية المستخدمة في الملاعب متعددة الأغراض ومناطق الترفيه.',
  },
  McWil: {
    specialty: 'ملاعب إسكواش وجدران زجاجية معتمدة من WSF',
    description:
      'شركة معتمدة من الاتحاد الدولي للإسكواش لتوريد ألواح الجدران مسبقة الصنع والزجاج المقوى للبطولات.',
  },
  Gezolan: {
    specialty: 'حبيبات وأسطح مطاطية EPDM عالية الجودة',
    description:
      'أنظمة مطاط EPDM سويسرية مقاومة للأشعة فوق البنفسجية، مصممة لامتصاص الصدمات ومتانة الملاعب الخارجية ومناطق اللعب.',
  },
  Rebound: {
    specialty: 'دهانات وبياض ملاعب إسكواش معتمدة من WSF',
    description:
      'الشركة البريطانية الرائدة في تصنيع أنظمة البياض والدهانات عالية التحمل لملاعب الإسكواش المعتمدة من الاتحاد الدولي.',
  },
  'Entre-Prises (EP Climbing)': {
    specialty: 'جدران تسلق معتمدة من IFSC و Clip ’n Climb',
    description:
      'الرائد الفرنسي العالمي في جدران تسلق السرعة المعتمدة من IFSC وصالات التسلق ومنشآت المغامرات الترفيهية.',
  },
  Stramatel: {
    specialty: 'شاشات FIBA ولوحات Scorepad والمكعبات المرئية',
    description:
      'المصنّع الفرنسي الرائد لشاشات النتائج LED المعتمدة من FIBA ووحدات التحكم اللمسية وساعات الهجوم والشاشات العملاقة.',
  },
  Bodet: {
    specialty: 'شاشات النتائج الاحترافية ولوحات الملاعب',
    description:
      'علامة فرنسية عريقة في إلكترونيات الرياضة توفر شاشات نتائج عالية الوضوح وأنظمة توقيت متزامنة للصالات والأندية.',
  },
  'ALGE-Timing': {
    specialty: 'أنظمة توقيت إلكترونية بدقة أجزاء من الألف من الثانية',
    description:
      'متخصص نمساوي في أنظمة التوقيت الرياضي الدقيقة لخطوط النهاية وبوابات الانطلاق ومعدات البطولات.',
  },
  Malmsten: {
    specialty: 'مستلزمات المسابح الأولمبية المعتمدة من FINA',
    description:
      'المورّد السويدي الرسمي لحبال حارات السباق الدولية وفواصل منع الأمواج ومعدات الانطلاق وإكسسوارات البطولات المائية.',
  },
  'AstralPool · Hayward · Bomba PSH': {
    specialty: 'مضخات وفلاتر تجارية وأنظمة ميكانيكا المسابح',
    description:
      'علامات إسبانية وأوروبية رائدة في مضخات المسابح التجارية عالية الكفاءة وخزانات الترشيح وأنظمة التدوير المتينة.',
  },
};

const AR_DIVISIONS: Record<string, string> = {
  'Khater Sports': 'خاطر سبورتس',
  'Khater Play': 'خاطر بلاي',
  'Khater Scapes': 'خاطر سكيبس',
  'Khater Tech': 'خاطر تيك',
  'Khater Aquatics': 'خاطر أكواتيكس',
  'Khater Sports & Play': 'خاطر سبورتس وبلاي',
};

function DivisionPill({ division, dark = false, isAr = false }: { division: string; dark?: boolean; isAr?: boolean }) {
  const isMulti = division === 'Khater Sports & Play';
  const label = isAr ? AR_DIVISIONS[division] ?? division : division;
  return (
    <span
      className={`inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest rtl:tracking-normal ${
        dark ? 'text-white' : 'text-[#5B5B5B]'
      }`}
    >
      <span
        className={`flex items-center gap-1 rounded-full px-1.5 py-0.5 ${
          dark ? 'bg-white/95' : 'border border-black/10 bg-black/5'
        }`}
      >
        {isMulti ? (
          <>
            <img src={resolveAssetSrc(sportsLogo)} alt="" className="h-3.5 w-auto object-contain" />
            <span className="font-mono text-[9px] text-black/40">+</span>
            <img src={resolveAssetSrc(playLogo)} alt="" className="h-3.5 w-auto object-contain" />
          </>
        ) : (
          <img
            src={resolveAssetSrc(getDivisionLogo(division))}
            alt=""
            className="h-3.5 w-auto max-w-[20px] object-contain"
          />
        )}
      </span>
      <span>{label}</span>
    </span>
  );
}

export default function GlobalPartnersSection() {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const sectionRef = useRef<HTMLElement | null>(null);
  const firstRender = useRef(true);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState<string | null>(null);

  const filtered = isAll(cat)
    ? GLOBAL_PARTNERS
    : GLOBAL_PARTNERS.filter((p) => norm(p.category) === norm(cat));

  const countFor = (name: string) =>
    isAll(name)
      ? GLOBAL_PARTNERS.length
      : GLOBAL_PARTNERS.filter((p) => norm(p.category) === norm(name)).length;

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.partners-head',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
      gsap.fromTo(
        '.partner-tile',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: { each: 0.05, from: 'start' },
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: '.partner-wall', start: 'top 85%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return undefined;
    }
    if (reducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.partner-tile',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [cat]);

  return (
    <section
      ref={sectionRef}
      id="global-partners"
      aria-label="Accredited International Manufacturing Partners"
      className="relative bg-white py-14 text-black lg:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="partners-head">
          <h2 className="text-3xl font-light tracking-tight text-black sm:text-4xl lg:text-5xl">
            {isAr ? (
              <>
                الشركاء <span className="font-medium text-[#B3B3B3]">والعلامات العالمية</span>
              </>
            ) : (
              <>
                International <span className="font-medium text-[#B3B3B3]">Partners &amp; Brands</span>
              </>
            )}
          </h2>
        </div>

        <div
          className="partners-head mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Partner categories"
        >
          {PARTNER_CATEGORIES.map((name) => {
            const on = norm(cat) === norm(name);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setCat(name);
                  setOpen(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rtl:tracking-normal ${
                  on
                    ? 'border-black bg-black text-white'
                    : 'border-[#B3B3B3] bg-white text-[#5B5B5B] hover:border-black hover:text-black'
                }`}
              >
                {isAr ? AR_CAT_LABELS[name] ?? name : name}
                <span className="font-mono text-[10px] text-[#B3B3B3]">
                  {String(countFor(name)).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="partner-wall mt-8 overflow-hidden ps-px pt-px">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((partner, i) => {
              const touchOpen = open === partner.name;
              const arPartner = isAr ? AR_PARTNER_COPY[partner.name] : undefined;
              const countryLabel = isAr ? AR_COUNTRIES[partner.country] ?? partner.country : partner.country;
              const specialtyLabel = arPartner?.specialty ?? partner.specialty;
              const descriptionLabel = arPartner?.description ?? partner.description;

              return (
                <article
                  key={partner.name}
                  tabIndex={0}
                  onClick={() => setOpen(touchOpen ? null : partner.name)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpen(touchOpen ? null : partner.name);
                    }
                  }}
                  className="partner-tile group relative -ms-px -mt-px h-[290px] cursor-pointer overflow-hidden border border-[#B3B3B3] bg-white outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
                >
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -end-2 top-6 select-none text-[6.5rem] font-black uppercase leading-none tracking-tighter text-transparent"
                      style={{ WebkitTextStroke: '1.5px rgba(179,179,179,0.55)' }}
                    >
                      {partner.code}
                    </span>

                    <div className="relative flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tabular-nums tracking-[0.2em] text-[#B3B3B3]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5B5B5B] rtl:tracking-normal">
                        {countryLabel}
                      </span>
                    </div>

                    <div className="relative">
                      <h3 className="text-2xl font-medium leading-tight tracking-tight text-black">
                        {partner.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs font-light leading-snug text-[#5B5B5B]">
                        {specialtyLabel}
                      </p>
                    </div>

                    <div className="relative flex items-center justify-between border-t border-[#B3B3B3]/40 pt-3">
                      <DivisionPill division={partner.division} dark={false} isAr={isAr} />
                      <span className="text-[10px] uppercase tracking-wider text-[#B3B3B3] rtl:tracking-normal">
                        {countryLabel}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`absolute inset-0 flex flex-col justify-between bg-black p-6 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      touchOpen
                        ? 'translate-y-0'
                        : 'translate-y-full lg:group-hover:translate-y-0 lg:group-focus-visible:translate-y-0'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#B3B3B3]">
                        {partner.code}
                      </span>
                      <ArrowUpRight size={18} className="text-white rtl:-scale-x-100" />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold leading-tight">{partner.name}</h3>
                      <p className="mt-1.5 text-xs font-semibold text-white">
                        {specialtyLabel}
                      </p>
                      <p className="mt-3 line-clamp-4 text-xs font-light leading-relaxed text-[#B3B3B3]">
                        {descriptionLabel}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/15 pt-3">
                      <DivisionPill division={partner.division} dark={true} isAr={isAr} />
                      <span className="text-[10px] uppercase tracking-wider text-[#B3B3B3] rtl:tracking-normal">
                        {countryLabel}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
