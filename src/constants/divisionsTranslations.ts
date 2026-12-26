import type { Lang } from '@/lib/i18n';
import type {
  ArcShowcaseItem,
  DivisionCertification,
  DivisionProject,
  PlaySolution,
  StandardSolution,
} from '@/types/divisions';

function mapCerts(
  items: DivisionCertification[],
  ar: Record<string, Partial<DivisionCertification>>,
  lang: Lang
): DivisionCertification[] {
  if (lang !== 'ar') return items;
  return items.map((c) => ({ ...c, ...(ar[c.key] || {}) }));
}

function mapProjects(
  items: DivisionProject[],
  ar: Array<Partial<DivisionProject>>,
  lang: Lang
): DivisionProject[] {
  if (lang !== 'ar') return items;
  return items.map((p, i) => ({ ...p, ...(ar[i] || {}) }));
}

function mapStandardSolutions(
  items: StandardSolution[],
  ar: Record<string, Partial<StandardSolution>>,
  lang: Lang
): StandardSolution[] {
  if (lang !== 'ar') return items;
  return items.map((s) => ({ ...s, ...(ar[s.id] || {}) }));
}

function mapArcItems(
  items: ArcShowcaseItem[],
  namesAr: string[],
  lang: Lang
): ArcShowcaseItem[] {
  if (lang !== 'ar') return items;
  return items.map((item, i) => ({ ...item, name: namesAr[i] || item.name }));
}

/* ============================================================================
 * KHATER PLAY
 * ========================================================================== */

export const PLAY_SPEC_KEY_AR: Record<string, string> = {
  capacity: 'السعة الاستيعابية',
  ageGroup: 'الفئة العمرية',
  standard: 'المعيار المعتمد',
  standards: 'المعايير المعتمدة',
  materials: 'الخامات',
  thickness: 'السماكة',
  system: 'النظام',
  palette: 'لوحة الألوان',
  ropeCore: 'قلب الحبل',
  height: 'الارتفاع',
  anchors: 'التثبيت',
  accessibility: 'إتاحة الوصول',
  sensoryElements: 'العناصر الحسية',
  safetyRating: 'تقييم السلامة',
  fallHeight: 'ارتفاع السقوط الحرج',
  surfaces: 'الأسطح',
  finishes: 'التشطيبات',
  timberClass: 'تصنيف الخشب',
  preservation: 'الحماية الطبيعية',
  sourcing: 'المصدر',
  aesthetics: 'الطابع التصميمي',
  dimensions: 'الأبعاد',
  density: 'الكثافة',
  drainage: 'تصريف المياه',
  waterDepth: 'عمق المياه',
  filtration: 'التنقية',
  surface: 'السطح',
  automation: 'التحكم الذكي',
};

const PLAY_CATS_AR: Record<string, string> = {
  All: 'الكل',
  'Play Structures': 'هياكل الألعاب',
  'Safety Flooring': 'أرضيات الأمان',
  'Climbing & Adventure': 'التسلق والمغامرات',
  'Inclusive & Early Years': 'الألعاب الشاملة والطفولة المبكرة',
};

const PLAY_SOLUTIONS_AR: Record<string, Partial<PlaySolution>> = {
  'multi-play-towers': {
    name: 'أبراج الألعاب متعددة المستويات',
    category: PLAY_CATS_AR['Play Structures'],
    badge: 'مطابق لمعيار EN 1176',
    description:
      'هياكل ألعاب معمارية متعددة المستويات تجمع بين الزحاليق الحلزونية والجسور المعلقة وأنفاق الزحف وأكواخ المراقبة، مصممة لتنمية التناسق الحركي واللعب الاجتماعي.',
    specs: {
      capacity: 'حتى 60 طفلاً',
      ageGroup: '3 – 14 سنة',
      standard: 'مطابق لمعيار EN 1176-1 / 3 / 4',
      materials: 'بولي إيثيلين عالي الكثافة (HDPE)، فولاذ مجلفن، خشب روبينيا',
    },
    features: ['قابلية التوسع المعياري', 'مفاصل آمنة ضد الانحشار', 'طلاءات مقاومة للأشعة فوق البنفسجية'],
  },
  'epdm-wet-pour': {
    name: 'أرضيات أمان EPDM المتصلة',
    category: PLAY_CATS_AR['Safety Flooring'],
    badge: 'مختبر وفق EN 1177 HIC',
    description:
      'أسطح مطاطية مزدوجة الطبقات لامتصاص الصدمات: طبقة أساس من مطاط SBR المعاد تدويره تعلوها طبقة تآكل ملونة من مطاط EPDM البكر، ومصممة لارتفاعات سقوط حرجة (CFH) معتمدة حتى 3.0 أمتار.',
    specs: {
      thickness: '15 مم – 120 مم حسب ارتفاع السقوط',
      system: 'صب موقعي مزدوج الطبقات (SBR + EPDM)',
      standard: 'امتصاص الصدمات EN 1177',
      palette: '24 لوناً ثابتاً مقاوماً للأشعة فوق البنفسجية',
    },
    features: ['صب موقعي بدون فواصل', 'مقاوم للانزلاق في جميع الأجواء', 'رسومات وأشكال مدمجة مخصصة'],
  },
  'climbing-pyramids': {
    name: 'أهرامات التسلق وشبكات الحبال',
    category: PLAY_CATS_AR['Climbing & Adventure'],
    badge: 'قلب فولاذي عالي الشد',
    description:
      'شبكات حبال بولي مدعمة بأسلاك فولاذية عالية الشد وأهرامات هندسية وعناصر تسلق لتنمية الإدراك المكاني ثلاثي الأبعاد وقوة القبضة والتوازن الديناميكي.',
    specs: {
      ropeCore: 'قلب فولاذي مقاوم للتخريب',
      height: 'أهرامات بارتفاع 3.5م – 9.0م',
      ageGroup: '5 – 16 سنة',
      anchors: 'قواعد خرسانية مدفونة ومسلحة',
    },
    features: ['قدرة تحمل عالية للشد', 'وصلات ألمنيوم مقاومة للتخريب', 'تصميم هندسي ثلاثي الأبعاد'],
  },
  'inclusive-play': {
    name: 'مناطق الألعاب الشاملة للجميع',
    category: PLAY_CATS_AR['Inclusive & Early Years'],
    badge: 'تصميم إتاحة شاملة',
    description:
      'مساحات لعب خالية من العوائق مصممة لجميع القدرات، تضم منحدرات للكراسي المتحركة بدون عتبات، ولوحات لعب حسية ولمسية، وألعاب دوارة بمستوى الأرض.',
    specs: {
      accessibility: 'إتاحة كاملة للكراسي المتحركة 100%',
      sensoryElements: 'محطات صوتية ولمسية وبصرية',
      standards: 'معيار EN 1176-1 / مبادئ الإتاحة الشاملة',
      safetyRating: 'انتقالات مطاطية ناعمة من EPDM بالكامل',
    },
    features: ['نقاط انتقال مستوية', 'أجراس وأنابيب صوتية تفاعلية', 'مقاعد تكيفية متعددة الاستخدام'],
  },
  'early-years-sensory': {
    name: 'مناطق الطفولة المبكرة والحسية',
    category: PLAY_CATS_AR['Inclusive & Early Years'],
    badge: 'أمان الحواف الناعمة',
    description:
      'مساحات استكشاف حسي بارتفاع سقوط منخفض مخصصة للحضانات والأندية العائلية، تضم مسارات لمسية وتلالاً صغيرة وأنفاق زحف آمنة وأكواخاً للعب التخيلي.',
    specs: {
      fallHeight: 'أقل من 0.6م (مستوى أمان فائق)',
      ageGroup: '1 – 4 سنوات',
      surfaces: 'وسائد فوم ممتصة للصدمات + EPDM ناعم',
      finishes: 'بوليمرات غير سامة وآمنة للتلامس الغذائي',
    },
    features: ['مقابض مريحة لأيدي الصغار', 'لوحات معرفية ولمسية', 'منحدرات لعب ناعمة ولطيفة'],
  },
  'robinia-nature-play': {
    name: 'ألعاب الطبيعة من خشب الروبينيا',
    category: PLAY_CATS_AR['Play Structures'],
    badge: 'خشب صلب الفئة الأولى',
    description:
      'بيئات لعب طبيعية منحوتة من خشب الروبينيا الصلب المقاوم للتعفن طبيعياً دون معالجات كيميائية، وتندمج بسلاسة مع الحدائق والمجتمعات السكنية الخضراء.',
    specs: {
      timberClass: 'فئة المتانة الأولى (Robinia Pseudoacacia)',
      preservation: 'مقاومة طبيعية للتعفن بدون مواد كيميائية',
      sourcing: 'غابات طبيعية مُدارة بشكل مستدام',
      aesthetics: 'جذوع عضوية منحنية ومنصات أشجار',
    },
    features: ['صديق للبيئة 100%', 'تشطيب ناعم خالٍ من الشظايا', 'اندماج طبيعي مع اللاندسكيب'],
  },
  'rubber-tiles-puzzle': {
    name: 'البلاطات المطاطية عالية الكثافة',
    category: PLAY_CATS_AR['Safety Flooring'],
    badge: 'تحمل كثافة الحركة العالية',
    description:
      'بلاطات مطاطية معيارية متشابكة مصممة لحركة المشاة الكثيفة ومناطق ألعاب المدارس ومناطق اللياقة الخارجية مع تركيب سريع فوق الخرسانة أو الحصى المدكوك.',
    specs: {
      dimensions: '500×500 مم / 1000×1000 مم',
      thickness: '25 مم – 50 مم متشابك',
      density: 'مزيج SBR / EPDM عالي الانضغاط',
      drainage: 'شبكة قنوات تصريف سفلية مدمجة',
    },
    features: ['استبدال معياري سريع', 'قنوات تصريف مياه داخلية', 'مرونة مريحة مضادة للإجهاد'],
  },
  'interactive-splash-pads': {
    name: 'حدائق الألعاب المائية التفاعلية (Splash Parks)',
    category: PLAY_CATS_AR['Climbing & Adventure'],
    badge: 'أمان مائي بدون عمق',
    description:
      'حدائق ألعاب مائية تفاعلية بدون مياه راكدة منفذة بالتكامل مع خاطر أكواتيكس، ومزودة بنوافير أرضية تعمل بالحساسات ودلاء مائية وأسطح EPDM مقاومة للانزلاق والكلور.',
    specs: {
      waterDepth: '0.0م (بدون مياه راكدة)',
      filtration: 'دورة مغلقة مستمرة بالتعقيم بالأشعة فوق البنفسجية',
      surface: 'مطاط مائي محبب مقاوم للكلور',
      automation: 'صمامات تتابع ذكية تفاعلية',
    },
    features: ['لا تتطلب منقذاً مائياً', 'دورة إعادة تدوير موفرة للمياه', 'حساسات رش بدون تلامس'],
  },
};

const PLAY_PROJECTS_AR: Array<Partial<DivisionProject>> = [
  {
    name: 'حدائق ماونتن فيو آي سيتي المركزية',
    location: 'القاهرة الجديدة و6 أكتوبر، مصر',
    type: 'مراكز ألعاب مجتمعية متكاملة',
    capacity: 'أكثر من 1,200 طفل يومياً',
    details:
      'تسليم متكامل لعدة مناطق ألعاب مميزة تتجاوز مساحتها 4,500 م²، وتشمل أبراج قلاع متعددة المستويات وتلال EPDM ثلاثية الأبعاد مع زحاليق مدمجة ومعدات لعب شاملة.',
    highlight: 'مشروع سكني رائد',
  },
  {
    name: 'مدارس القرية الذكية ومتروبوليتان',
    location: 'الجيزة والقاهرة، مصر',
    type: 'ساحات ترفيه أكاديمية وتنمية حركية',
    capacity: '800 طالب',
    details:
      'تجهيزات ملاعب حديثة معايرة لتطور المهارات الحركية المبكرة، بأرضيات EPDM ممتصة للصدمات مدمج بها أرقام تعليمية وبوصلات وحبال حواجز.',
    highlight: 'معيار أكاديمي رائد',
  },
  {
    name: 'منتجعات مكادي بالاس والبحر الأحمر',
    location: 'الغردقة، البحر الأحمر، مصر',
    type: 'حديقة ألعاب ومغامرات لمنتجع ساحلي',
    capacity: 'وجهة ترفيهية عائلية',
    details:
      'تنفيذ مناطق ألعاب ساحلية فائقة التحمل بملحقات ستانلس ستيل بحري 316 وبوليمرات مقاومة للأشعة فوق البنفسجية والملوحة مع مناطق لعب ناعم وألعاب مائية.',
    highlight: 'معلم سياحي وفندقي',
  },
  {
    name: 'نادي الزهور ونادي هليوبوليس الرياضي',
    location: 'مدينة نصر ومصر الجديدة، القاهرة',
    type: 'مراكز ألعاب كبرى للأندية الرياضية',
    capacity: 'كثافة تشغيل عالية في عطلات الأسبوع',
    details:
      'تطوير ضخم لمناطق المغامرات يضم أهرامات حبال تسلق بارتفاع 8 أمتار وخطوط انزلاق مزدوجة ومناطق ألعاب أطفال بأرضيات معتمدة وفق EN 1177.',
    highlight: 'نادي رياضي عريق',
  },
];

const PLAY_CERTS_AR: Record<string, Partial<DivisionCertification>> = {
  en1176: {
    code: 'EN 1176',
    sub: 'كود السلامة الأوروبي',
    title: 'سلامة معدات الملاعب والألعاب',
    scope: 'الأبراج والزحاليق والأراجيح والدوارات',
    text: 'جميع معدات الألعاب مصممة وفق المواصفة الأوروبية EN 1176 لضمان مسافات الأمان والمفاصل الآمنة وحواجز الحماية من السقوط.',
  },
  en1177: {
    code: 'EN 1177 HIC',
    sub: 'اختبار امتصاص الصدمات',
    title: 'أسطح الأمان الممتصة للصدمات',
    scope: 'مطاط EPDM المتصل والبلاطات المطاطية',
    text: 'مختبرة معملياً وفق معيار EN 1177 لمعيار إصابة الرأس (HIC) مع معايرة السماكة لارتفاعات سقوط حرجة معتمدة حتى 3.0 أمتار.',
  },
  iso9001: {
    code: 'ISO 9001:2015',
    sub: 'إدارة الجودة',
    title: 'جودة التصنيع والتنفيذ',
    scope: 'فحص المصنع والتركيب الميداني',
    text: 'مراجعة منهجية لإدارة الجودة تشمل المخططات الهندسية والتسوية بالليزر لطبقات الأساس وتثبيت القواعد والتسليم النهائي.',
  },
  iso45001: {
    code: 'ISO 45001:2018',
    sub: 'السلامة المهنية',
    title: 'إدارة الصحة والسلامة في المواقع',
    scope: 'فرق التركيب الميدانية',
    text: 'بروتوكولات صارمة للصحة والسلامة والبيئة لحماية الفنيين ومواقع المشاريع والمجتمع المحيط أثناء أعمال التركيب.',
  },
  inclusive: {
    code: 'التصميم الشامل',
    sub: 'إرشادات الإتاحة الشاملة',
    title: 'اللعب الشامل لجميع القدرات',
    scope: 'المنحدرات ونقاط الانتقال والمحطات الحسية',
    text: 'تصميم خالٍ من العوائق يتيح للأطفال من جميع القدرات البدنية والإدراكية الوصول إلى مناطق اللعب بسلاسة وأمان.',
  },
  childSafe: {
    code: 'مواد آمنة للأطفال',
    sub: 'خالية من السموم ومقاومة للأشعة',
    title: 'بوليمرات خالية من المعادن الثقيلة',
    scope: 'ألواح HDPE وأصباغ EPDM والطلاءات',
    text: 'حبيبات EPDM بكر خالية 100% من المعادن الثقيلة وألواح HDPE آمنة وغير سامة مع مواد رابطة مقاومة للأشعة فوق البنفسجية.',
  },
};

const PLAY_ARC_AR = [
  'أبراج متعددة',
  'أرضيات EPDM',
  'أهرامات الحبال',
  'ألعاب شاملة',
  'مناطق الصغار',
  'خشب روبينيا',
  'ألعاب مائية',
];

export function localizePlayCategories(cats: string[], lang: Lang): string[] {
  if (lang !== 'ar') return cats;
  return cats.map((c) => PLAY_CATS_AR[c] || c);
}

export function localizePlaySolutions(items: PlaySolution[], lang: Lang): PlaySolution[] {
  if (lang !== 'ar') return items;
  return items.map((s) => ({ ...s, ...(PLAY_SOLUTIONS_AR[s.id] || {}) }));
}

export function localizePlayProjects(items: DivisionProject[], lang: Lang): DivisionProject[] {
  return mapProjects(items, PLAY_PROJECTS_AR, lang);
}

export function localizePlayCertifications(items: DivisionCertification[], lang: Lang): DivisionCertification[] {
  return mapCerts(items, PLAY_CERTS_AR, lang);
}

export function localizePlayArcItems(items: ArcShowcaseItem[], lang: Lang): ArcShowcaseItem[] {
  return mapArcItems(items, PLAY_ARC_AR, lang);
}

/* ============================================================================
 * KHATER SCAPES
 * ========================================================================== */

const SCAPES_CATS_AR: Record<string, string> = {
  All: 'الكل',
  'Hardscape Services': 'أعمال الهاردسكيب (الإنشائية)',
  'Softscape Services': 'أعمال السوفتسكيب (الزراعية)',
};

const SCAPES_SOLUTIONS_AR: Record<string, Partial<StandardSolution>> = {
  'earthwork-grading': {
    name: 'أعمال الحفر وتجهيز المواقع',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'تجهيز وتسوية الموقع',
    description:
      'أعمال تجهيز المواقع والحفر والردم والتسوية بالليزر التي تؤسس البنية الإنشائية المتينة لكافة مشروعات تنسيق المواقع.',
    scopeItems: ['تجهيز الموقع العام', 'أعمال الحفر وطبقات الأساس', 'التدريج والتسوية بالليزر'],
  },
  'sidewalks-curbs': {
    name: 'الأرصفة والبردورات ومجاري التصريف',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'ممرات المشاة',
    description:
      'أرصفة خرسانية متينة وممرات مشاة وبردورات مسبقة الصب ومجاري تصريف أمطار مصممة لحركة مشاة آمنة وتصريف فعال.',
    scopeItems: ['أرصفة وممرات المشاة', 'البردورات مسبقة الصب', 'قنوات تصريف المياه السطحية'],
  },
  'pavers-stonework': {
    name: 'الأعمال الحجرية والتراسات والإنترلوك',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'التراسات ومحيط المسابح',
    description:
      'الأعمال الحجرية والتراسات ومحيط حمامات السباحة والأسوار المحيطة وبلاط الإنترلوك المنفذ بمتانة معمارية وجمالية عالية.',
    scopeItems: ['بلاط الإنترلوك المتداخل', 'الأعمال الحجرية المعمارية', 'التراسات ومحيط المسابح', 'الأسوار المحيطة'],
  },
  'water-features': {
    name: 'المسطحات المائية والنوافير',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'النوافير والشلالات',
    description:
      'مسطحات مائية زخرفية تشمل النوافير المعمارية المخصصة والمجاري المائية والشلالات المتدرجة وممرات الحصى الجافة.',
    scopeItems: ['نوافير معمارية مخصصة', 'شلالات وأحواض عاكسة', 'مجاري حصى جافة (Dry Riverbeds)'],
  },
  'pergolas-furniture': {
    name: 'البرجولات والمظلات وأثاث المواقع',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'التظليل ومرافق المواقع',
    description:
      'أثاث المواقع الخارجية واللوحات الإرشادية والمظلات المشدودة والبرجولات الخشبية المخصصة للراحة المناخية وتجمعات الزوار.',
    scopeItems: ['برجولات خشبية مخصصة', 'مظلات وخيام مشدودة', 'مقاعد وأثاث المواقع', 'اللوحات الإرشادية'],
  },
  'irrigation-lighting': {
    name: 'شبكات الري الذكية والإنارة الخارجية',
    category: SCAPES_CATS_AR['Hardscape Services'],
    scopeBadge: 'بنية تحتية متكاملة',
    description:
      'بنية تحتية خارجية متكاملة تضم شبكات الري الآلية الذكية والشبكات الكهربائية الخارجية ووحدات الإنارة التجميلية.',
    scopeItems: ['أنظمة وشبكات الري الذكية', 'الشبكات الكهربائية الخارجية', 'وحدات الإنارة والتمديدات'],
  },
  'trees-planting': {
    name: 'زراعة الأشجار والنخيل المعمر',
    category: SCAPES_CATS_AR['Softscape Services'],
    scopeBadge: 'الأشجار والنخيل الناضج',
    description:
      'اختيار وتوريد وزراعة الأشجار الناضجة وأشجار الظل ونخيل الزينة لإضفاء ارتفاع وحضور بصري فوري للمشروع.',
    scopeItems: ['توريد وزراعة الأشجار الناضجة', 'أشجار الظل والزينة', 'زراعة ونقل النخيل'],
  },
  'shrubs-flowers': {
    name: 'الشجيرات والزهور وأحواض النباتات',
    category: SCAPES_CATS_AR['Softscape Services'],
    scopeBadge: 'تشكيلات نباتية',
    description:
      'تشكيلات زراعية نابضة بالحياة تجمع بين الشجيرات دائمة الخضرة والزهور الموسمية والمستديمة ومغطيات التربة.',
    scopeItems: ['شجيرات دائمة الخضرة', 'نباتات موسمية ومستديمة', 'أحواض زهور تجميلية'],
  },
  'natural-turf': {
    name: 'النجيل الطبيعي والمسطحات الخضراء',
    category: SCAPES_CATS_AR['Softscape Services'],
    scopeBadge: 'النجيل الطبيعي',
    description:
      'توريد وتجهيز التربة وزراعة رولات النجيل الطبيعي الفاخر للحدائق والمناطق الترفيهية والمجتمعات السكنية.',
    scopeItems: ['زراعة رولات النجيل الطبيعي', 'تجهيز وتخصيب التربة', 'مسطحات خضراء مفتوحة'],
  },
  'landscape-architecture': {
    name: 'تصميم وهندسة اللاندسكيب',
    category: SCAPES_CATS_AR['Softscape Services'],
    scopeBadge: 'التصميم والتخطيط العام',
    description:
      'تصميم معماري متكامل للموقع العام يوازن بين العناصر النباتية الحية والمنشآت المدنية والطابع المعماري للمشروع.',
    scopeItems: ['هندسة وتصميم اللاندسكيب', 'التخطيط المكاني العام', 'اختيار اللوحة النباتية'],
  },
  'landscape-renovations': {
    name: 'تطوير وصيانة اللاندسكيب',
    category: SCAPES_CATS_AR['Softscape Services'],
    scopeBadge: 'التجديد والتأهيل',
    description:
      'تجديد وتطوير المساحات الخضراء القائمة وإعادة الزراعة ومعالجة التربة لإعادة الحيوية والجمال للمواقع القائمة.',
    scopeItems: ['تجديد وتأهيل اللاندسكيب', 'إعادة الزراعة والتنشيط', 'رفع كفاءة المواقع القائمة'],
  },
};

const SCAPES_PROJECTS_AR: Array<Partial<DivisionProject>> = [
  {
    name: 'المنتجعات الساحلية الفاخرة والممشى البحري',
    location: 'الوجهات الساحلية والبحر الأحمر',
    type: 'لاندسكيب الواجهات البحرية والضيافة',
    capacity: 'تخضير ساحلي متكامل',
    details:
      'تنفيذ ممرات المشاة الساحلية ونخيل التمر المقاوم للملوحة وشبكات الري بالتنقيط المحوسبة والنوافير المعمارية الملائمة للبيئة الساحلية.',
    highlight: 'مشروعات ساحلية وفندقية',
  },
  {
    name: 'المجتمعات السكنية المتكاملة والحدائق',
    location: 'المجتمعات العمرانية الجديدة',
    type: 'المساحات الخضراء السكنية الخاصة',
    capacity: 'مناظر طبيعية للمعيشة المجتمعية',
    details:
      'تشكيل مسطحات النجيل الطبيعي وممرات الحجر الطبيعي والري تحت السطحي والبرجولات الخشبية وزراعة أشجار الظل الناضجة.',
    highlight: 'مشروعات سكنية متكاملة',
  },
  {
    name: 'الساحات التجارية والحضرية متعددة الاستخدام',
    location: 'مناطق الأعمال والمراكز التجارية',
    type: 'ساحات المشاة والمراكز التجارية',
    capacity: 'مساحات عامة عالية الكثافة',
    details:
      'أرضيات إنترلوك وجرانيت فائقة التحمل، نوافير متدرجة، ممرات مشاة، إنارة ليلية معمارية، وأعمال مدنية متكاملة.',
    highlight: 'مشروعات تجارية وحضرية',
  },
  {
    name: 'الأندية الرياضية والحرم الجامعي',
    location: 'الأندية الكبرى والمنشآت التعليمية',
    type: 'تنسيق المواقع الرياضية متعددة الأنشطة',
    capacity: 'مجمعات خارجية واسعة',
    details:
      'دمج المساحات الترفيهية الخضراء مع المنشآت الرياضية عبر نجيل طبيعي مسوّى بالليزر وأحزمة أشجار ومظلات جلوس وممرات مشاة.',
    highlight: 'مشروعات أندية وجامعات',
  },
];

const SCAPES_CERTS_AR: Record<string, Partial<DivisionCertification>> = {
  iso14001: {
    code: 'ISO 14001:2015',
    sub: 'الأنظمة البيئية',
    title: 'معايير الإدارة البيئية',
    scope: 'الإنشاء المستدام وممارسات الموقع',
    text: 'عمليات إدارة بيئية مدققة تضمن تسوية مستدامة للموقع، ومنع تعرية التربة، وترشيد المياه، وخلو التنفيذ من أي تلوث كيميائي.',
  },
  smartWater: {
    code: 'كود المياه الذكي',
    sub: 'ترشيد المياه',
    title: 'هندسة كفاءة الري الدقيقة',
    scope: 'الري بالتنقيط والحساسات الذكية',
    text: 'أنظمة ري توفر أكثر من 40% من المياه عبر حساسات التبخر والنتح والجدولة المحوسبة للمناطق دون فاقد سطحي.',
  },
  bsHardscape: {
    code: 'BS EN 1338 / 1340',
    sub: 'معايير الهندسة المدنية',
    title: 'متانة الرصف والأعمال الصلبة',
    scope: 'الإنترلوك والبردورات ودمك الأساس',
    text: 'التزام صارم بالمعايير البريطانية والأوروبية لقوة الانضغاط ومقاومة الانزلاق وتحمل الأحمال المرورية الثقيلة.',
  },
  bsSoftscape: {
    code: 'BS 3936 / BS 4428',
    sub: 'الأكواد البستانية',
    title: 'مواصفات المشاتل والزراعة',
    scope: 'حماية الجذور وتخصيب التربة',
    text: 'مواصفات قياسية للحفاظ على كتل جذور الأشجار الناضجة ومعالجة التربة عضوياً وضمان أعلى نسب نجاح للنقل والزراعة.',
  },
  iso9001: {
    code: 'ISO 9001:2015',
    sub: 'ضمان الجودة',
    title: 'مراقبة جودة المشاريع المتكاملة',
    scope: 'المساحة والتسوية بالليزر والتسليم',
    text: 'بروتوكولات ضمان جودة شاملة تغطي التسوية الموجهة بالليزر واختبارات ضغط الشبكات المدفونة واعتمادات المعامل.',
  },
  leedSustainable: {
    code: 'توافق LEED',
    sub: 'معايير المباني الخضراء',
    title: 'المواقع المستدامة والمناخ المصغر',
    scope: 'تقليل الجزر الحرارية والنباتات المحلية',
    text: 'التوافق مع مبادئ LEED للمواقع المستدامة باستخدام خامات رصف عاكسة للحرارة ونباتات محلية متحملة للجفاف.',
  },
};

const SCAPES_ARC_AR = [
  'ساحات الهاردسكيب',
  'المسطحات الخضراء',
  'الري الذكي',
  'المسطحات المائية',
  'برجولات خشبية',
  'نخيل معمر',
  'الإنارة الليلية',
];

export function localizeScapesCategories(cats: string[], lang: Lang): string[] {
  if (lang !== 'ar') return cats;
  return cats.map((c) => SCAPES_CATS_AR[c] || c);
}

export function localizeScapesSolutions(items: StandardSolution[], lang: Lang): StandardSolution[] {
  return mapStandardSolutions(items, SCAPES_SOLUTIONS_AR, lang);
}

export function localizeScapesProjects(items: DivisionProject[], lang: Lang): DivisionProject[] {
  return mapProjects(items, SCAPES_PROJECTS_AR, lang);
}

export function localizeScapesCertifications(items: DivisionCertification[], lang: Lang): DivisionCertification[] {
  return mapCerts(items, SCAPES_CERTS_AR, lang);
}

export function localizeScapesArcItems(items: ArcShowcaseItem[], lang: Lang): ArcShowcaseItem[] {
  return mapArcItems(items, SCAPES_ARC_AR, lang);
}

/* ============================================================================
 * KHATER TECH
 * ========================================================================== */

const TECH_CATS_AR: Record<string, string> = {
  All: 'الكل',
  'Scoreboards & Displays': 'لوحات النتائج والشاشات',
  'Timing & Aquatic Systems': 'التوقيت وأنظمة المسابح',
  'Court Lighting': 'إنارة الملاعب',
};

const TECH_SOLUTIONS_AR: Record<string, Partial<StandardSolution>> = {
  'electronic-scoreboards': {
    name: 'لوحات النتائج الإلكترونية متعددة الرياضات',
    category: TECH_CATS_AR['Scoreboards & Displays'],
    scopeBadge: 'معتمد من FIBA',
    description:
      'مجموعة متكاملة من لوحات النتائج الإلكترونية LED الداخلية والخارجية لكرة السلة واليد والطائرة والقدم والرجبي، مصممة بالتعاون مع Stramatel وفق معايير FIBA وFFBB وLNB.',
    scopeItems: [
      'لوحات LED لكرة السلة واليد والطائرة',
      'شاشات إلكترونية خارجية لكرة القدم والرجبي',
      'ساعات الـ 24 ثانية ومؤشرات الاستحواذ',
      'واجهات بولي كربونيت مقاومة لصدمات الكرة',
    ],
  },
  'video-displays-cubes': {
    name: 'شاشات الفيديو LED ومكعبات العرض',
    category: TECH_CATS_AR['Scoreboards & Displays'],
    scopeBadge: 'شاشات البث الرياضي',
    description:
      'جدران فيديو LED عالية الدقة ومكعبات عرض معلقة في منتصف الصالات وأنظمة هجينة لعرض النتائج المباشرة والإعادات والمحتوى التفاعلي.',
    scopeItems: [
      'لوحات نتائج مدمجة بشاشات فيديو LED',
      'شاشات LED كاملة الألوان داخلية وخارجية',
      'مكعبات فيديو معلقة للصالات المغطاة',
      'أنظمة تحكم مخصصة للبث المرئي',
    ],
  },
  'scorepad-console': {
    name: 'وحدات التحكم باللمس Scorepad',
    category: TECH_CATS_AR['Scoreboards & Displays'],
    scopeBadge: 'تحكم باللمس',
    description:
      'لوحة تحكم لمسية متعددة الرياضات (Scorepad) تتيح لمشغلي الصالات إدارة لوحات النتائج وشاشات الفيديو وتلفزيونات المنشأة من واجهة واحدة.',
    scopeItems: [
      'وحدة تشغيل لمسية متعددة الرياضات',
      'تحكم موحد باللوحات والشاشات والتلفزيون',
      'اتصال لاسلكي RF وسلكي موثوق',
      'قواعد مباريات الاتحادات الدولية محملة مسبقاً',
    ],
  },
  'pool-touchpad-starting': {
    name: 'أنظمة لوحات اللمس والبدء للمسابح',
    category: TECH_CATS_AR['Timing & Aquatic Systems'],
    scopeBadge: 'دقة بالمللي ثانية',
    description:
      'أنظمة بدء ولمس تنافسية لحمامات السباحة مصممة وفق مواصفات الاتحاد الدولي للسباحة (World Aquatics / FINA) لتسجيل اللمسات بدقة المللي ثانية مع مزامنة فورية للوحات النتائج.',
    scopeItems: [
      'لوحات لمس تنافسية عالية الحساسية للحارات',
      'منصات انطلاق وإشارات بدء إلكترونية',
      'مزامنة فورية تلقائية مع شاشات المسبح',
      'إلغاء أخطاء التوقيت اليدوي بالكامل',
    ],
  },
  'athletics-timing': {
    name: 'أنظمة التوقيت الرياضي للبطولات',
    category: TECH_CATS_AR['Timing & Aquatic Systems'],
    scopeBadge: 'توقيت رسمي للسباقات',
    description:
      'أنظمة توقيت إلكترونية موثوقة لمضامير ألعاب القوى والسباحة والبطولات الداخلية حيث يحدد كل جزء من الثانية النتائج الرسمية.',
    scopeItems: [
      'حساسات إلكترونية لخطوط البداية والنهاية',
      'نقل آلي للأزمنة المرحلية وبيانات السباق',
      'ربط مباشر مع شاشات LED بالملعب',
      'أنظمة طاقة احتياطية مزدوجة للبطولات',
    ],
  },
  'arena-sync-networks': {
    name: 'شبكات التحكم والمزامنة المتكاملة للصالات',
    category: TECH_CATS_AR['Timing & Aquatic Systems'],
    scopeBadge: 'إلكترونيات متكاملة',
    description:
      'هندسة إلكترونية شاملة وتمديدات إشارة ومزامنة صافرات الحكام والتشغيل التجريبي لربط لوحات النتائج وأجهزة التوقيت والشاشات في شبكة واحدة.',
    scopeItems: [
      'مزامنة ساعة المباراة والـ 24 ثانية والصافرة',
      'تمديدات إشارة وطاقة مهيكلة للصالات',
      'التركيب والمعايرة والاختبار بالموقع',
      'تدريب المشغلين والدعم الفني المستمر',
    ],
  },
  'court-lighting-poles': {
    name: 'أعمدة إنارة الملاعب والكشافات الخارجية',
    category: TECH_CATS_AR['Court Lighting'],
    scopeBadge: 'LED مقاوم للعوامل الجوية',
    description:
      'أعمدة إنارة مجلفنة مصممة هندسياً مع كشافات LED مقاومة للعوامل الجوية لملاعب التنس والبادل والسلة والطائرة وكرة القدم برؤية متجانسة.',
    scopeItems: [
      'أعمدة إنارة إنشائية مجلفنة للملاعب',
      'كشافات LED موفرة للطاقة ومقاومة للأجواء',
      'توزيع بصري مضاد للوهج',
      'أمان اللعب الليلي ووضوح رؤية الكرة',
    ],
  },
  'stadium-arena-lighting': {
    name: 'إنارة الصالات المغطاة والاستادات',
    category: TECH_CATS_AR['Court Lighting'],
    scopeBadge: 'مستويات إضاءة قابلة للتعديل',
    description:
      'أنظمة إضاءة LED عالية القدرة للصالات الرياضية المغطاة والاستادات بمستويات إضاءة قابلة للضبط للتدريب اليومي والبطولات والبث التلفزيوني.',
    scopeItems: [
      'كشافات LED عالية القدرة للصالات المغطاة',
      'أوضاع إضاءة مبرمجة للتدريب والبطولات',
      'إضاءة بث تلفزيوني خالية من الوميض والوهج',
      'كفاءة طاقة عالية وعمر تشغيلي طويل',
    ],
  },
};

const TECH_PROJECTS_AR: Array<Partial<DivisionProject>> = [
  {
    name: 'استاد القاهرة — كأس العالم لكرة السلة تحت 19 سنة',
    location: 'القاهرة، مصر (مرجع معتمد)',
    type: 'إلكترونيات صالات البطولات الدولية',
    capacity: 'تجهيز بطولة كأس العالم FIBA',
    details:
      'توريد وتشغيل لوحات النتائج الإلكترونية المعتمدة دولياً وشاشات الفيديو LED وأنظمة توقيت الهجمة لدعم بطولة كأس العالم لكرة السلة FIBA U19 باستاد القاهرة.',
    highlight: 'حدث دولي معتمد',
  },
  {
    name: 'مجمعات التوقيت المائي الأولمبية وشبه الأولمبية',
    location: 'مجمعات السباحة الوطنية والأندية',
    type: 'لوحات لمس وتوقيت مسابح وفق FINA',
    capacity: 'أتمتة الحارات بدقة المللي ثانية',
    details:
      'توريد ودمج متكامل لأنظمة بدء ولمس المسابح وحساسات النهاية ومنصات الانطلاق ولوحات النتائج الرقمية المتزامنة وفق معايير World Aquatics.',
    highlight: 'قطاع التوقيت المائي',
  },
  {
    name: 'الصالات المغطاة متعددة الأغراض والأندية',
    location: 'الأندية الرياضية والمنشآت الأكاديمية',
    type: 'لوحات النتائج ومكعبات الفيديو وScorepad',
    capacity: 'أنظمة إلكترونية متعددة الرياضات',
    details:
      'تحديث شامل للصالات المغطاة بلوحات Stramatel متعددة الرياضات ووحدات Scorepad اللمسية وشاشات الفيديو المعلقة وإنارة LED عالية القدرة.',
    highlight: 'قطاع الصالات المغطاة',
  },
  {
    name: 'الملاعب الخارجية المضاءة ومجمعات ألعاب القوى',
    location: 'الأندية والمنتجعات والمدن الرياضية',
    type: 'أعمدة إنارة الملاعب وتوقيت المضامير',
    capacity: 'تشغيل نهاري وليلي في كل الأجواء',
    details:
      'تصميم وتنفيذ أعمدة إنارة مجلفنة ببصريات LED دقيقة لملاعب التنس والبادل والسلة ومضامير ألعاب القوى لإضاءة متجانسة.',
    highlight: 'قطاع الإنارة الخارجية',
  },
];

const TECH_CERTS_AR: Record<string, Partial<DivisionCertification>> = {
  fiba: {
    code: 'اعتماد FIBA',
    sub: 'الاتحاد الدولي لكرة السلة',
    title: 'لوحات نتائج وساعات معتمدة من FIBA',
    scope: 'اللوحات، ساعات الـ 24 ثانية، ووحدات التحكم',
    text: 'لوحات نتائج LED إلكترونية وشاشات استحواذ 24 ثانية ووحدات تحكم متعددة الرياضات مطابقة لاشتراطات FIBA وFFBB وLNB.',
  },
  stramatel: {
    code: 'STRAMATEL',
    sub: 'الشريك الفرنسي الرسمي',
    title: 'شريك الإلكترونيات الرياضية الأوروبي',
    scope: 'اللوحات، Scorepad ومكعبات الفيديو',
    text: 'شراكة رسمية مع شركة Stramatel الفرنسية لتقديم أحدث لوحات النتائج الإلكترونية ووحدات Scorepad وحلول شاشات LED في مصر.',
  },
  finaTiming: {
    code: 'World Aquatics',
    sub: 'معايير FINA',
    title: 'توافق لوحات اللمس والتوقيت المائي',
    scope: 'لوحات اللمس، منصات الانطلاق، والشاشات',
    text: 'أنظمة بدء ولمس تنافسية ومعدات توقيت إلكترونية لمسابح البطولات بدقة المللي ثانية وفق مواصفات الاتحاد الدولي للسباحة.',
  },
  iaafTiming: {
    code: 'World Athletics',
    sub: 'معايير IAAF',
    title: 'معدات التوقيت الإلكتروني للمضامير',
    scope: 'مكعبات الانطلاق وتكامل التوقيت',
    text: 'معدات منافسات معتمدة لألعاب القوى تشمل مكعبات الانطلاق وواجهات توقيت السباقات وشاشات العرض المتزامنة بالاستادات.',
  },
  enLighting: {
    code: 'EN 12193',
    sub: 'الإنارة الرياضية',
    title: 'المعيار الأوروبي لإنارة الملاعب',
    scope: 'تجانس الشدة الضوئية ومنع الوهج',
    text: 'أعمدة إنارة الملاعب وكشافات الصالات LED معايرة وفق معيار EN 12193 لضمان تجانس الإضاءة وتقليل الوهج ووضوح الرؤية الليلية.',
  },
  ipProtection: {
    code: 'IP65 / IK08',
    sub: 'حماية المعدات',
    title: 'مقاومة العوامل الجوية وصدمات الكرة',
    scope: 'الأعمدة الخارجية والشاشات ولوحات الصالات',
    text: 'شاشات إلكترونية وكشافات خارجية مصنفة لمقاومة الأتربة والمياه (IP65) ومقاومة الصدمات القوية للكرات الرياضية (IK08 / DIN 18032-3).',
  },
};

const TECH_ARC_AR = [
  'لوحات LED',
  'مكعبات الفيديو',
  'وحدات Scorepad',
  'لوحات لمس المسابح',
  'التوقيت الدقيق',
  'أعمدة إنارة الملاعب',
  'كشافات الصالات',
];

export function localizeTechCategories(cats: string[], lang: Lang): string[] {
  if (lang !== 'ar') return cats;
  return cats.map((c) => TECH_CATS_AR[c] || c);
}

export function localizeTechSolutions(items: StandardSolution[], lang: Lang): StandardSolution[] {
  return mapStandardSolutions(items, TECH_SOLUTIONS_AR, lang);
}

export function localizeTechProjects(items: DivisionProject[], lang: Lang): DivisionProject[] {
  return mapProjects(items, TECH_PROJECTS_AR, lang);
}

export function localizeTechCertifications(items: DivisionCertification[], lang: Lang): DivisionCertification[] {
  return mapCerts(items, TECH_CERTS_AR, lang);
}

export function localizeTechArcItems(items: ArcShowcaseItem[], lang: Lang): ArcShowcaseItem[] {
  return mapArcItems(items, TECH_ARC_AR, lang);
}

/* ============================================================================
 * KHATER AQUATICS
 * ========================================================================== */

const AQUATICS_CATS_AR: Record<string, string> = {
  All: 'الكل',
  'Competition Pools': 'مسابح البطولات والمنافسات',
  'Leisure & Custom Pools': 'المسابح الترفيهية والمخصصة',
  'Mechanical & Equipment': 'الأنظمة الميكانيكية والمعدات',
};

const AQUATICS_SOLUTIONS_AR: Record<string, Partial<StandardSolution>> = {
  'olympic-pools': {
    name: 'حمامات السباحة الأولمبية',
    category: AQUATICS_CATS_AR['Competition Pools'],
    scopeBadge: 'مواصفات FINA 50م × 25م',
    description:
      'حمامات سباحة أولمبية بمقاس 50م × 25م وبحد أدنى للعمق 2 متر، منفذة بدقة وفق اشتراطات الاتحاد الدولي للسباحة (World Aquatics / FINA) شاملة حارات المنافسات والبدء.',
    scopeItems: [
      'أبعاد المنافسات الدولية 50م × 25م',
      'حد أدنى لعمق المياه القياسي 2.0م',
      'تخطيط حارات السباق والحارات الجانبية',
      'توافق كامل مع تفاوتات World Aquatics (FINA)',
    ],
  },
  'semi-olympic-pools': {
    name: 'حمامات السباحة نصف الأولمبية',
    category: AQUATICS_CATS_AR['Competition Pools'],
    scopeBadge: '25م للأندية والأكاديميات',
    description:
      'حمامات سباحة بطول 25 متراً مثالية للأندية الرياضية والمدارس الدولية والمراكز المجتمعية لتعليم السباحة والتدريبات المكثفة.',
    scopeItems: [
      'مقاس تدريبي قياسي بطول 25 متراً',
      'مصممة للأندية والمدارس والأكاديميات',
      'فواصل حارات مانعة للأمواج وعلامات قياسية',
      'توازن مثالي بين التدريب والتعليم',
    ],
  },
  'concrete-prefab-pools': {
    name: 'المسابح الخرسانية ومسابح البانيل مسبقة الصنع',
    category: AQUATICS_CATS_AR['Competition Pools'],
    scopeBadge: 'تنفيذ إنشائي متكامل',
    description:
      'هندسة إنشائية ومدنية متكاملة للمسابح تشمل الهياكل الخرسانية المسلحة المعزولة أو المسابح المعيارية مسبقة الصنع بدقة مقاسات البطولات.',
    scopeItems: [
      'إنشاءات خرسانية مسلحة معزولة ضد التسرب',
      'هياكل مسابح معيارية مسبقة الصنع عالية الدقة',
      'قنوات فائض محيطية وتشطيبات سيراميك متخصصة',
      'عمر افتراضي طويل وعزل هندسي محكم',
    ],
  },
  'competition-accessories': {
    name: 'تجهيزات وإكسسوارات مسابح البطولات',
    category: AQUATICS_CATS_AR['Competition Pools'],
    scopeBadge: 'جاهز للبطولات',
    description:
      'تجهيز متكامل لمسابح المنافسات يشمل منصات الانطلاق الدولية وحبال الحارات المانعة للأمواج وأعلام الظهر والسلالم البحرية.',
    scopeItems: [
      'منصات انطلاق وبدء قياسية للبطولات',
      'حبال حارات مانعة للأمواج وبكرات تخزين',
      'خطوط تحذير البداية الخاطئة والسباحة على الظهر',
      'سلالم ستانلس ستيل بحري وإكسسوارات الحواف',
    ],
  },
  'leisure-pools': {
    name: 'المسابح الترفيهية ومسابح المنتجعات',
    category: AQUATICS_CATS_AR['Leisure & Custom Pools'],
    scopeBadge: 'المنتجعات والأندية',
    description:
      'مسابح ترفيهية ومعمارية مصممة للاسترخاء والتجمعات العائلية والمنتجعات السياحية الفاخرة والمجمعات السكنية والأندية.',
    scopeItems: [
      'أشكال حرة ومعمارية مصممة حسب الطلب',
      'تراسات استرخاء للفنادق والمنتجعات والأندية',
      'مناطق مخصصة قليلة العمق للأطفال والعائلات',
      'تكامل سلس مع أعمال اللاندسكيب من خاطر سكيبس',
    ],
  },
  'filtration-pumps': {
    name: 'الأنظمة الميكانيكية والطلمبات والفلاتر',
    category: AQUATICS_CATS_AR['Mechanical & Equipment'],
    scopeBadge: 'غرف ميكانيكية قليلة الصيانة',
    description:
      'غرف طلمبات ومعالجة مياه بمواصفات دولية تضم طلمبات تدوير تجارية عالية الكفاءة وفلاتر رملية وأنظمة معالجة تقلل تكاليف الصيانة.',
    scopeItems: [
      'طلمبات تدوير تجارية عالية الكفاءة',
      'فلاتر فائقة التحمل وخزانات موازنة',
      'أنظمة نقاء المياه والمعالجة الكيميائية الآلية',
      'تصميم هندسي لتقليل تكاليف التشغيل',
    ],
  },
  'heating-circulation': {
    name: 'تدفئة المسابح وتدوير المياه',
    category: AQUATICS_CATS_AR['Mechanical & Equipment'],
    scopeBadge: 'تشغيل طوال العام',
    description:
      'أنظمة متكاملة لتدفئة المسابح وتوزيع المياه حرارياً بما يتيح للأندية والمدارس والمنتجعات التشغيل المريح خلال فصل الشتاء وساعات المساء.',
    scopeItems: [
      'مبادلات حرارية ومضخات تسخين تجارية',
      'دوائر توزيع حراري متجانس للمياه',
      'لوحات تحكم آلية لضبط درجات الحرارة',
      'جاهزية للتدريب والضيافة على مدار السنة',
    ],
  },
  'touchpad-timing-integration': {
    name: 'أنظمة لوحات اللمس ومزامنة التوقيت',
    category: AQUATICS_CATS_AR['Mechanical & Equipment'],
    scopeBadge: 'بالتكامل مع خاطر تك',
    description:
      'أنظمة بدء ولمس إلكترونية لمسابح البطولات منفذة بالتكامل مع خاطر تك لتحقيق توقيت سباقات بدقة المللي ثانية ومزامنة تلقائية مع لوحات النتائج.',
    scopeItems: [
      'لوحات لمس تنافسية في نهاية الحارات',
      'حساسات تتابع إلكترونية بمنصات الانطلاق',
      'ربط مباشر مع شاشات LED بجانب المسبح',
      'دقة بالمللي ثانية بدون أخطاء بشرية',
    ],
  },
};

const AQUATICS_PROJECTS_AR: Array<Partial<DivisionProject>> = [
  {
    name: 'حمامات سباحة نادي المعادي',
    location: 'القاهرة، مصر',
    type: 'مرافق سباحة أولمبية وترفيهية',
    capacity: 'نادي رياضي عريق',
    details:
      'تنفيذ وتجهيز حمامات السباحة الأولمبية والترفيهية بنادي المعادي مع أنظمة تدوير مياه عالية المتانة ومعدات منافسات وتشطيبات دولية.',
    highlight: 'مشروع أندية معتمد',
  },
  {
    name: 'القرية الأولمبية للدفاع الجوي',
    location: 'القاهرة الجديدة، مصر',
    type: 'منشآت سباحة بمواصفات أولمبية',
    capacity: 'مجمع أولمبي متكامل',
    details:
      'تنفيذ متكامل لحمامات سباحة مطابقة للمعايير التنافسية داخل القرية الأولمبية للدفاع الجوي لدعم التدريبات والبطولات الوطنية.',
    highlight: 'مجمع أولمبي معتمد',
  },
  {
    name: 'القرية الأولمبية ببورسعيد',
    location: 'بورسعيد، مصر',
    type: 'منشآت سباحة ومنافسات مائية',
    capacity: 'مدينة رياضية إقليمية',
    details:
      'إنشاء وتشغيل البنية التحتية لحمامات السباحة التنافسية داخل القرية الأولمبية ببورسعيد مع دمج أنظمة التنقية وإكسسوارات السباقات الدولية.',
    highlight: 'مدينة رياضية معتمدة',
  },
  {
    name: 'مدرسة هايليبيري الدولية',
    location: 'القاهرة، مصر',
    type: 'حمام سباحة أكاديمي وتدريبي',
    capacity: 'حرم مدرسي دولي',
    details:
      'تنفيذ مرافق سباحة تعليمية متخصصة لتدريب الطلاب وتعليم السباحة واستضافة البطولات المدرسية بأعلى معايير الأمان حول المسبح.',
    highlight: 'منشأة تعليمية معتمدة',
  },
];

const AQUATICS_CERTS_AR: Record<string, Partial<DivisionCertification>> = {
  fina: {
    code: 'World Aquatics',
    sub: 'مواصفات FINA',
    title: 'معايير مسابح البطولات الأولمبية',
    scope: 'مقاسات 50م × 25م والأعماق والحارات',
    text: 'مسابح أولمبية خرسانية ومسبقة الصنع منفذة وفق مواصفات World Aquatics (FINA) من حيث الأبعاد والعمق ومنصات البدء ولوحات اللمس.',
  },
  structural: {
    code: 'بناء عالي الدقة',
    sub: 'خرسانة ومسبق الصنع',
    title: 'هندسة إنشائية مزدوجة للمسابح',
    scope: 'العزل المائي والهياكل المعيارية',
    text: 'خبرة متكاملة في الهياكل الخرسانية المسلحة والمسابح مسبقة الصنع المصممة للحفاظ على دقة الأطوال التنافسية بالمليمتر.',
  },
  mechanical: {
    code: 'MEP تجاري',
    sub: 'الطلمبات والفلاتر',
    title: 'أنظمة ميكانيكية قليلة الصيانة',
    scope: 'التنقية والتدوير والتعقيم',
    text: 'معدات غرف ميكانيكية دولية تشمل الطلمبات عالية الكفاءة والفلاتر التجارية وتمديدات التدوير لضمان نقاء المياه وتقليل الصيانة.',
  },
  timingSync: {
    code: 'مزامنة اللمس',
    sub: 'إلكترونيات المسابح',
    title: 'تكامل توقيت الحارات بالمللي ثانية',
    scope: 'منصات الانطلاق ولوحات اللمس والشاشات',
    text: 'تجهيز ميكانيكي وكهربائي سلس لأنظمة لوحات اللمس المتوافقة مع FINA ولوحات النتائج الرقمية بالتكامل مع خاطر تك.',
  },
  thermal: {
    code: 'تدفئة طوال العام',
    sub: 'التدوير الحراري',
    title: 'تدفئة المسابح وإدارة الطاقة',
    scope: 'المبادلات الحرارية والتدفق المتوازن',
    text: 'أنظمة تدفئة وتوزيع هيدروليكي متوازن تحافظ على درجات حرارة مريحة وثابتة للمسابح التنافسية والترفيهية طوال العام.',
  },
  deckSafety: {
    code: 'أمان المسابح',
    sub: 'سلامة المحيط وجودة المياه',
    title: 'أمان المناطق الرطبة ومحيط المسبح',
    scope: 'حواف مانعة للانزلاق وقنوات الفائض',
    text: 'تشطيبات محيطة عالية التماسك ومقاومة للانزلاق وقنوات فائض مستوية وإكسسوارات ستانلس ستيل بحري لأقصى أمان للسباحين.',
  },
};

const AQUATICS_ARC_AR = [
  'مسابح أولمبية',
  'مسابح نصف أولمبية',
  'مسابح ترفيهية',
  'مسابح مسبقة الصنع',
  'التنقية والطلمبات',
  'معدات البطولات',
  'توقيت لوحات اللمس',
];

export function localizeAquaticsCategories(cats: string[], lang: Lang): string[] {
  if (lang !== 'ar') return cats;
  return cats.map((c) => AQUATICS_CATS_AR[c] || c);
}

export function localizeAquaticsSolutions(items: StandardSolution[], lang: Lang): StandardSolution[] {
  return mapStandardSolutions(items, AQUATICS_SOLUTIONS_AR, lang);
}

export function localizeAquaticsProjects(items: DivisionProject[], lang: Lang): DivisionProject[] {
  return mapProjects(items, AQUATICS_PROJECTS_AR, lang);
}

export function localizeAquaticsCertifications(items: DivisionCertification[], lang: Lang): DivisionCertification[] {
  return mapCerts(items, AQUATICS_CERTS_AR, lang);
}

export function localizeAquaticsArcItems(items: ArcShowcaseItem[], lang: Lang): ArcShowcaseItem[] {
  return mapArcItems(items, AQUATICS_ARC_AR, lang);
}
