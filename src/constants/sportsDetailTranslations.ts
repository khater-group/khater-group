import type { Lang } from '@/lib/i18n';
import type { SportCategory, SportDiscipline } from '@/types/sports';

interface SportDetailArEntry {
  name: string;
  detailTitle: string;
  badge: string;
  description: string;
  systemsLabel?: string;
  systemsKind?: string;
  systems: Record<string, string>;
  projects: Array<{ name: string; type?: string }>;
}

const AR_CATEGORIES: Record<Exclude<SportCategory, 'All'>, string> = {
  'Ball Sports': 'رياضات الكرة',
  'Racket Sports': 'رياضات المضرب',
  'Tracks & Specialty': 'المضامير والتخصصات',
};

const AR_SPORTS_DETAIL: Record<string, SportDetailArEntry> = {
  football: {
    name: 'كرة القدم',
    detailTitle: 'ملاعب كرة القدم',
    badge: 'معيار FIFA Quality Pro',
    description: 'ملاعب نجيل طبيعي وصناعي وهجين للاستادات والأندية والمدارس.',
    systems: {
      'Natural turf': 'النجيل الطبيعي',
      'Synthetic turf': 'النجيل الصناعي',
      'Hybrid turf': 'النجيل الهجين',
    },
    projects: [
      { name: 'استاد جامعة الإسكندرية', type: 'ملعب' },
      { name: 'استاد بنها', type: 'استاد' },
      { name: 'استاد برج العرب' },
      { name: 'مدرسة هايليبيري الدولية' },
      { name: 'نادي رويال سيتي' },
      { name: 'استاد هيئة قناة السويس', type: 'ملعب هجين' },
    ],
  },
  basketball: {
    name: 'كرة السلة',
    detailTitle: 'ملاعب كرة السلة',
    badge: 'المستوى الأول FIBA',
    description: 'أرضيات ملاعب منفذة وفق المعايير الدولية: باركيه خشبي، فينيل، بولي يوريثان (PU) وأكريليك.',
    systems: {
      'Wood floors': 'أرضيات خشبية (باركيه)',
      'Vinyl floors': 'أرضيات فينيل',
      'Indoor PU floors': 'أرضيات PU داخلية',
      'Outdoor PU floors': 'أرضيات PU خارجية',
      'Acrylic floors': 'أرضيات أكريليك',
    },
    projects: [],
  },
  tennis: {
    name: 'التنس',
    detailTitle: 'ملاعب التنس',
    badge: 'تصنيف سرعة السطح ITF',
    description: 'ملاعب تنس للفنادق والأندية والمدن الرياضية، بنظام البولي يوريثان المتصل أو النجيل الصناعي.',
    systems: {
      'Seamless polyurethane': 'بولي يوريثان متصل (Seamless PU)',
      'Synthetic turf': 'النجيل الصناعي',
    },
    projects: [
      { name: 'فندق إنتركونتيننتال', type: 'ملعب تنس' },
      { name: 'المدينة الرياضية ببورسعيد', type: 'ملاعب تنس' },
      { name: 'نادي رويال سيتي', type: 'ملاعب تنس' },
      { name: 'نادي العبور الرياضي', type: 'ملاعب نجيل صناعي' },
    ],
  },
  padel: {
    name: 'البادل',
    detailTitle: 'ملاعب البادل',
    badge: 'معيار FIP الدولي',
    description: 'ملاعب بادل تنس مصممة ومنفذة للأندية الرياضية.',
    systems: {},
    projects: [{ name: 'نادي رويال سيتي', type: 'ملاعب بادل تنس' }],
  },
  squash: {
    name: 'الإسكواش',
    detailTitle: 'ملاعب الإسكواش',
    badge: 'معتمد من WSF',
    description: 'ملاعب إسكواش بجدران بلاستر Rebound وزجاج McWil المعتمد.',
    systems: {
      'Rebound plaster walls': 'جدران بلاستر Rebound',
      'Wall panels': 'ألواح جدارية معتمدة',
      'McWil glass walls': 'جدران زجاجية McWil',
    },
    projects: [
      { name: 'زد بارك (ZED Park)' },
      { name: 'المدينة الرياضية ببورسعيد' },
      { name: 'نادي النرجس' },
      { name: 'الجونة' },
    ],
  },
  tracks: {
    name: 'ألعاب القوى والمضامير',
    detailTitle: 'مضامير ألعاب القوى والدراجات',
    badge: 'أنظمة معتمدة من الاتحاد الدولي لألعاب القوى',
    description: 'أنظمة مضامير ألعاب القوى المبطنة ومضامير الدراجات؛ نفذت خاطر سبورتس أبرز المضامير في مصر.',
    systems: {
      'Athletics tracks': 'مضامير ألعاب القوى',
      'Cycling tracks': 'مضامير الدراجات',
    },
    projects: [
      { name: 'جامعة الإسكندرية', type: 'مضمار ألعاب قوى' },
      { name: 'استاد الإسكندرية', type: 'مضمار ألعاب قوى' },
      { name: 'استاد الإسماعيلية', type: 'مضمار ألعاب قوى' },
      { name: 'استاد السلام', type: 'مضمار ألعاب قوى' },
      { name: 'استاد السويس', type: 'مضمار ألعاب قوى' },
      { name: 'استاد هيئة قناة السويس', type: 'مضمار ألعاب قوى' },
      { name: 'نادي هليوبوليس — مدينة الشروق', type: 'مضمار دراجات' },
    ],
  },
  hockey: {
    name: 'الهوكي',
    detailTitle: 'ملاعب الهوكي',
    badge: 'ملاعب معتمدة من FIH',
    description: 'أرضيات هوكي الميدان والهوكي الجليدي وفق المعايير الدولية، بما في ذلك الملاعب المعتمدة من الاتحاد الدولي للهوكي (FIH).',
    systems: {
      'Artificial turf': 'النجيل الصناعي',
      'Synthetic ice rink': 'حلبة جليد صناعي',
    },
    projects: [
      { name: 'المدينة الرياضية ببورسعيد', type: 'ملعب هوكي — اعتماد FIH' },
      { name: 'نادي العبور الرياضي', type: 'حلبة جليد صناعي' },
    ],
  },
  volleyball: {
    name: 'الكرة الطائرة',
    detailTitle: 'ملاعب الكرة الطائرة',
    badge: 'معيار FIVB الدولي',
    description: 'أرضيات كرة طائرة داخلية وخارجية من الفينيل والبولي يوريثان والخشب والأكريليك.',
    systems: {
      'Indoor vinyl floor': 'أرضية فينيل داخلية',
      'Indoor PU floor': 'أرضية PU داخلية',
      'Indoor wood floor': 'أرضية خشبية داخلية',
      'Outdoor PU floor': 'أرضية PU خارجية',
      'Outdoor acrylic floor': 'أرضية أكريليك خارجية',
    },
    projects: [],
  },
  handball: {
    name: 'كرة اليد',
    detailTitle: 'ملاعب كرة اليد',
    badge: 'معيار IHF الدولي',
    description: 'أرضيات كرة يد داخلية وخارجية من البولي يوريثان والخشب والفينيل والأكريليك.',
    systems: {
      'Indoor PU floor': 'أرضية PU داخلية',
      'Indoor wood floor': 'أرضية خشبية داخلية',
      'Indoor vinyl floor': 'أرضية فينيل داخلية',
      'Outdoor PU floor': 'أرضية PU خارجية',
      'Outdoor acrylic floor': 'أرضية أكريليك خارجية',
    },
    projects: [
      { name: 'نادي المقاولون العرب الرياضي', type: 'ملاعب داخلية' },
      { name: 'استاد برج العرب', type: 'صالة مغطاة' },
    ],
  },
  multipurpose: {
    name: 'الملاعب متعددة الأغراض',
    detailTitle: 'الملاعب والصالات متعددة الأغراض',
    badge: 'معيار متعدد الرياضات',
    description: 'أرضيات متينة وعالية الاستجابة للملاعب والصالات التي تستضيف عدة رياضات.',
    systems: {
      'Wood floor': 'أرضية خشبية (باركيه)',
      'Indoor PU': 'PU داخلي',
      'Indoor vinyl': 'فينيل داخلي',
      'Outdoor acrylic': 'أكريليك خارجي',
      'Outdoor PU': 'PU خارجي',
    },
    projects: [
      { name: 'استاد برج العرب', type: 'صالة مغطاة متعددة الأغراض' },
      { name: 'مدرسة هايليبيري الدولية', type: 'صالة مغطاة' },
      { name: 'القاعدة البحرية', type: 'ملعب متعدد الأغراض' },
      { name: 'نادي هليوبوليس' },
    ],
  },
  playgrounds: {
    name: 'مناطق الألعاب',
    detailTitle: 'مناطق وملاعب الأطفال',
    badge: 'كود السلامة EN 1177',
    description: 'بلاطات مطاطية آمنة وملونة وأسطح ومعدات لمناطق الأطفال، بالإضافة إلى جدران وألعاب التسلق.',
    systemsLabel: 'المعدات والأسطح',
    systemsKind: 'معدات',
    systems: {
      'Playground equipment': 'معدات مناطق الألعاب',
      'Rubber tiles': 'بلاطات مطاطية',
      'Artificial grass': 'نجيل صناعي',
      'Vinyl floors': 'أرضيات فينيل',
    },
    projects: [{ name: 'نادي الصيد — القطامية' }],
  },
  climbing: {
    name: 'جدران التسلق',
    detailTitle: 'جدران التسلق الاحترافية',
    badge: 'جدار سرعة معتمد من IFSC',
    description: 'جدران تسلق للبطولات والصالات الرياضية والمدارس والمراكز الترفيهية، بما في ذلك جدار سرعة معتمد من IFSC.',
    systemsLabel: 'التطبيقات',
    systemsKind: 'تطبيق',
    systems: {
      'Professional competition': 'بطولات المحترفين',
      'Climbing gyms': 'صالات التسلق',
      'Schools & universities': 'المدارس والجامعات',
      Leisure: 'المراكز الترفيهية',
    },
    projects: [],
  },
  landscape: {
    name: 'تنسيق المواقع',
    detailTitle: 'تنسيق المواقع واللاندسكيب',
    badge: 'الأعمال الصلبة والزراعية',
    description: 'إنشاء وتنسيق المواقع: الأعمال الصلبة (الممرات، محيط المسابح، الأحجار، الإنترلوك، النوافير) والأعمال الزراعية (النباتات، الأشجار، المسطحات الخضراء).',
    systemsLabel: 'خدمات تنسيق المواقع',
    systemsKind: 'خدمة',
    systems: {
      Hardscapes: 'الأعمال الصلبة (Hardscapes)',
      Softscapes: 'الأعمال الزراعية (Softscapes)',
    },
    projects: [],
  },
  padbol: {
    name: 'البادبول',
    detailTitle: 'ملاعب البادبول',
    badge: 'البادبول الرسمي',
    description: 'ملاعب البادبول؛ الرياضة الديناميكية الرسمية التي تجمع بين كرة القدم والبادل والكرة الطائرة.',
    systems: {},
    projects: [],
  },
};

export function getSportCategoryLabel(category: Exclude<SportCategory, 'All'>, lang: Lang): string {
  if (lang !== 'ar') return category;
  return AR_CATEGORIES[category] || category;
}

export function getSportDetailTitle(sport: SportDiscipline, lang: Lang): string {
  if (lang !== 'ar') return `${sport.name} Courts & Fields`;
  return AR_SPORTS_DETAIL[sport.id]?.detailTitle || `ملاعب ${sport.name}`;
}

export function localizeSportDiscipline(sport: SportDiscipline, lang: Lang): SportDiscipline {
  if (lang !== 'ar') return sport;
  const ar = AR_SPORTS_DETAIL[sport.id];
  if (!ar) return sport;

  const systemsLabel = ar.systemsLabel || 'أنظمة الأرضيات المعتمدة';
  const systemsKind = ar.systemsKind || 'نظام أرضيات';

  const projects = sport.projects.map((p, idx) => {
    const arProj = ar.projects[idx];
    return {
      ...p,
      name: arProj?.name || p.name,
      type: arProj?.type ?? p.type,
    };
  });

  const systems = sport.systems.map((s) => ({
    ...s,
    name: ar.systems[s.name] || s.name,
  }));

  const entries = sport.entries.map((entry) => {
    const projIdx = sport.projects.findIndex((p) => p.name === entry.title);
    if (projIdx >= 0) {
      const arProj = ar.projects[projIdx];
      return {
        ...entry,
        kind: 'مشروع',
        title: arProj?.name || entry.title,
        sub: arProj?.type ?? entry.sub,
      };
    }
    return {
      ...entry,
      kind: systemsKind,
      title: ar.systems[entry.title] || entry.title,
    };
  });

  return {
    ...sport,
    name: ar.name,
    badge: ar.badge,
    description: ar.description,
    systemsLabel,
    systemsKind,
    projects,
    systems,
    entries,
  };
}
