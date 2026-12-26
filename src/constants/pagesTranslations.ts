import type { SiteLang } from '@/lib/i18n';

export const PAGES_COPY = {
  en: {
    aboutPage: {
      bannerTitle: 'Built Across Every Environment',
      bannerDesc:
        'An integrated group bringing specialized expertise together across sports, landscapes, play, aquatics, and technology.',
      whoWeAreLead: 'Who We',
      whoWeAreAccent: 'Are',
      whoP1Prefix: 'Khater Sports was established in',
      whoP1Suffix:
        ', specializing in different sectors of the sports industry, starting with trading sporting goods with a focus on customer satisfaction.',
      whoP2:
        'The company later rapidly emerged as a leading sports construction company in Egypt, building some of the largest stadiums, sporting clubs, and other facilities across the country.',
      whoP3:
        'Along with its regional outreach, it has also widened its scope of work to include sports consultations, sports development, and manufacturing, offering comprehensive, customized sports solutions aiming to create an attractive environment for people to play sports and lead a healthier lifestyle, ultimately improving the community’s well-being.',
      pillars: [
        {
          id: 'quality',
          title: 'Unmatched Quality',
          text: 'Strong partnerships with world-renowned accredited firms have made us the supplier of choice for anyone looking to build a state-of-the-art sports facility.',
          tag: '21 international partners',
        },
        {
          id: 'engineers',
          title: 'Expert Engineers',
          text: 'We are proud to have the best sports construction engineers and technicians in the region, ensuring that every project is delivered with superior quality and international standards.',
          tag: 'International standards',
        },
        {
          id: 'reach',
          title: 'Regional Reach',
          text: 'With over 40 years of proven success in every governorate in Egypt, we have started to expand our market regionally to become the trusted sports expert in Africa and the Middle East.',
          tag: 'Egypt · Saudi Arabia · Sudan · Libya · Palestine · Somaliland',
        },
      ],
      missionTabs: {
        mission: {
          title: 'Our Mission',
          content:
            'Fueled by our unwavering passion for fitness, integrity, and social responsibility, we are dedicated to enhancing the community’s well-being by offering specialized sports solutions.',
          highlight: 'Our mission is to make people fitter and healthier.',
        },
        vision: {
          title: 'Our Vision',
          content:
            'To be the premier provider, shaping the future of sports infrastructure by combining sustainability, innovation, and performance.',
        },
        valuesTitle: 'Core Values',
        values: [
          { name: 'Passion', text: 'Our relentless passion fuels our continuous improvement.' },
          {
            name: 'Integrity',
            text: 'Trust is earned through our unwavering commitment to respect, honesty, and ethical conduct.',
          },
          {
            name: 'Excellence',
            text: 'We are consistently refining our systems to optimize performance and align our business strategies with our people’s capabilities.',
          },
        ],
      },
      journeySince: 'Since 1987',
      journeyLead: 'Our',
      journeyAccent: 'Journey',
      journeyChapters: [
        {
          number: '01',
          title: 'Our Beginning',
          text: 'We began our journey by trading sporting goods, prioritizing customer satisfaction at every step.',
        },
        {
          number: '02',
          title: 'Rapid Growth',
          text: 'We quickly established ourselves as a leading sports construction company in Egypt, building some of the largest stadiums, sporting clubs, and other facilities across the nation.',
        },
        {
          number: '03',
          title: 'Unmatched Quality',
          text: 'Our dedication to using premium materials and partnering with world-renowned accredited firms has made us the supplier of choice for state-of-the-art sports facilities.',
        },
        {
          number: '04',
          title: 'Regional Expansion',
          text: 'With over 40 years of success in Egypt, we’ve expanded our expertise to become a trusted sports expert across Africa and the Middle East.',
        },
        {
          number: '05',
          title: 'Beyond Construction',
          text: 'We’ve broadened our scope to include sports consultations, development, and manufacturing. Our aim is to deliver customized solutions for all your sporting needs.',
        },
      ],
      whatWeDoLead: 'From concept',
      whatWeDoAccent: 'to completion.',
      whatWeDoIntro:
        'Khater Group goes beyond simply constructing facilities. We offer a complete range of services across sports, aquatics, technology, landscapes, play and maintenance, including:',
      whatWeDoProjectPrompt: 'Have a project in mind?',
      whatWeDoCta: 'Get in touch',
      whatWeDoServices: {
        turnkey: {
          label: 'Turn-key',
          title: 'Turn-key Sports Facility & Construction',
          description:
            'From concept to completion, we handle all aspects of building your dream sports facility, ensuring the highest quality and adherence to international standards.',
        },
        consulting: {
          label: 'Consulting',
          title: 'Consulting',
          description:
            'Our team of experts can guide you through every phase of your project, from feasibility studies and site selection to planning, design, and equipment procurement.',
        },
        development: {
          label: 'Development',
          title: 'Development',
          description:
            'We work with communities and organizations to develop comprehensive sports solutions and facilities that increase participation and foster a culture of physical activity.',
        },
        landscape: {
          label: 'Landscape',
          title: 'Transforming Outdoor Spaces',
          description:
            'Our expert designers specialize in creating stunning landscapes that enhance the beauty and functionality of outdoor areas, from initial design concepts to final installation, ensuring a seamless and stress-free process.',
        },
      } as Record<string, { label: string; title: string; description: string }>,
      whyLead: 'Why Choose',
      whyAccent: 'Khater Group?',
      whyReasons: [
        {
          id: 'experience',
          title: 'Unmatched Experience',
          description:
            'With over 40 years in the industry, we have the expertise to deliver any sports facility project, big or small.',
        },
        {
          id: 'quality',
          title: 'Commitment to Quality',
          description:
            'We use only the finest materials and employ the most skilled professionals to ensure your facility is built to last.',
        },
        {
          id: 'solutions',
          title: 'Comprehensive Solutions',
          description: 'We offer a wide range of services under one roof, saving you time and money.',
        },
        {
          id: 'sustainability',
          title: 'Sustainable Approach',
          description:
            'We are committed to building environmentally friendly facilities that minimize our impact on the planet.',
        },
        {
          id: 'passion',
          title: 'Passion for Sports',
          description:
            'We share your passion for sports and are dedicated to creating spaces that inspire athletes of all levels.',
        },
      ],
      commitmentLead: 'Our',
      commitmentAccent: 'Commitment',
      commitmentP1:
        'We are committed to delivering exceptional solutions that exceed our clients’ expectations.',
      commitmentP2:
        'We prioritize sustainability, innovation, and customer satisfaction in everything we do.',
      commitmentP3Prefix: 'By partnering with',
      commitmentP3Brand: 'Khater Group',
      commitmentP3Suffix:
        ', you’re choosing a trusted partner with a proven track record of delivering world-class sports facilities.',
      commitmentPriorities: ['Sustainability', 'Innovation', 'Customer satisfaction'],
      commitmentStats: ['Years in the industry', 'Clients trust us', 'International partners'],
      commitmentCtaHeading: 'Join us in building the future of sports and landscapes!',
      commitmentCtaText:
        'Contact us today to discuss your project and see how Khater Group can help you bring your vision to life.',
      commitmentCtaButton: 'Contact us',
    },
    partnersPage: {
      bannerTitle: 'Partners & Brands',
      bannerDesc:
        'Direct partnerships with 12+ tier-one European and American manufacturers powering every division of Khater Group.',
    },
    projectsPage: {
      bannerTitle: '40+ Years of Landmark Projects Across MENA',
      bannerDesc:
        'Explore Khater Group’s specialized business sectors delivering turnkey sports infrastructure, active play hubs, living landscapes, arena electronics, and competition aquatic centers.',
    },
    newsClientsPage: {
      bannerTitle: 'Global Alliances. Landmark Milestones.',
      bannerDesc:
        'From Saudi Vision 2030 destinations with Red Sea Global to 40+ years of landmark venues and 36+ institutional clients across Egypt and MENA.',
    },
    careersPage: {
      bannerTitle: 'Build Landmark Infrastructure With Us',
      bannerDesc:
        'Join the engineers, architects, and planners executing Egypt and the region’s most ambitious sports complexes, aquatic centers, and urban landscapes.',
    },
    contactPage: {
      bannerTitle: 'Start a Conversation with Khater Group',
      bannerDesc:
        'Whether planning an Olympic sports arena, municipal park, commercial aquatic center, or turnkey landscape, our engineering leadership is ready to collaborate.',
    },
  },
  ar: {
    aboutPage: {
      bannerTitle: 'بناء متكامل لكل بيئة رياضية',
      bannerDesc:
        'مجموعة متكاملة تجمع الخبرات المتخصصة عبر المنشآت الرياضية، اللاندسكيب، مساحات اللعب، المسابح الأولمبية، والتكنولوجيا.',
      whoWeAreLead: 'من',
      whoWeAreAccent: 'نحن',
      whoP1Prefix: 'تأسست خاطر سبورتس عام',
      whoP1Suffix:
        ' متخصصة في قطاعات الصناعة الرياضية المختلفة، بدءاً من تجارة المستلزمات الرياضية مع التركيز الدائم على رضا العملاء.',
      whoP2:
        'سرعان ما برزت الشركة كإحدى كبرى شركات الإنشاءات الرياضية في مصر، من خلال تنفيذ عدد من أكبر الاستادات والأندية والمنشآت الرياضية على مستوى الجمهورية.',
      whoP3:
        'ومع توسعها الإقليمي، وسّعت المجموعة نطاق أعمالها ليشمل الاستشارات الرياضية والتطوير والتصنيع، مقدمة حلولاً متكاملة ومخصصة تهدف إلى خلق بيئة جاذبة لممارسة الرياضة ونمط حياة أكثر صحة، بما يرتقي بجودة حياة المجتمع.',
      pillars: [
        {
          id: 'quality',
          title: 'جودة لا تضاهى',
          text: 'شراكاتنا القوية مع كبرى الشركات العالمية المعتمدة جعلتنا الخيار الأول لبناء المنشآت الرياضية بأحدث المعايير.',
          tag: '21 شريكاً دولياً',
        },
        {
          id: 'engineers',
          title: 'مهندسون خبراء',
          text: 'نفخر بامتلاك نخبة من أفضل مهندسي وفنيي الإنشاءات الرياضية في المنطقة لضمان تنفيذ كل مشروع بأعلى جودة ومعايير دولية.',
          tag: 'معايير دولية معتمدة',
        },
        {
          id: 'reach',
          title: 'انتشار إقليمي',
          text: 'بخبرة تتجاوز 40 عاماً في جميع محافظات مصر، توسعنا إقليمياً لنصبح الشريك الموثوق في أفريقيا والشرق الأوسط.',
          tag: 'مصر · السعودية · السودان · ليبيا · فلسطين · أرض الصومال',
        },
      ],
      missionTabs: {
        mission: {
          title: 'رسالتنا',
          content:
            'مدفوعين بشغفنا المستمر باللياقة والنزاهة والمسؤولية الاجتماعية، نلتزم بتعزيز صحة المجتمع عبر تقديم حلول رياضية متخصصة.',
          highlight: 'رسالتنا هي جعل الناس أكثر لياقة وصحة.',
        },
        vision: {
          title: 'رؤيتنا',
          content:
            'أن نكون المزوّد الرائد الذي يصوغ مستقبل البنية التحتية الرياضية عبر الجمع بين الاستدامة والابتكار والأداء.',
        },
        valuesTitle: 'قيمنا الأساسية',
        values: [
          { name: 'الشغف', text: 'شغفنا المتواصل هو المحرك الأساسي لتطورنا المستمر.' },
          {
            name: 'النزاهة',
            text: 'نكتسب الثقة عبر التزامنا الراسخ بالاحترام والصدق والأخلاقيات المهنية.',
          },
          {
            name: 'التميّز',
            text: 'نعمل باستمرار على تطوير أنظمتنا لتحسين الأداء ومواءمة استراتيجياتنا مع قدرات فريقنا.',
          },
        ],
      },
      journeySince: 'منذ 1987',
      journeyLead: 'مسيرة',
      journeyAccent: 'نجاحنا',
      journeyChapters: [
        {
          number: '01',
          title: 'البداية',
          text: 'بدأنا رحلتنا في تجارة المستلزمات الرياضية واضعين رضا العميل في مقدمة أولوياتنا في كل خطوة.',
        },
        {
          number: '02',
          title: 'نمو متسارع',
          text: 'رسّخنا مكانتنا سريعاً كشركة رائدة في الإنشاءات الرياضية بمصر، ببناء أكبر الاستادات والأندية الرياضية.',
        },
        {
          number: '03',
          title: 'جودة استثنائية',
          text: 'التزامنا بأفضل الخامات والشراكة مع كبرى العلامات العالمية المعتمدة جعلنا الشريك المفضل للمنشآت الحديثة.',
        },
        {
          number: '04',
          title: 'التوسع الإقليمي',
          text: 'بعد أكثر من 40 عاماً من النجاح في مصر، نقلنا خبرتنا لنصبح مرجعاً رياضياً موثوقاً في أفريقيا والشرق الأوسط.',
        },
        {
          number: '05',
          title: 'ما بعد الإنشاءات',
          text: 'وسّعنا نطاق أعمالنا ليشمل الاستشارات والتطوير والتصنيع لتقديم حلول متكاملة لكافة الاحتياجات الرياضية.',
        },
      ],
      whatWeDoLead: 'من الفكرة',
      whatWeDoAccent: 'إلى التسليم.',
      whatWeDoIntro:
        'تتجاوز مجموعة خاطر مجرد بناء المنشآت؛ فنحن نقدم منظومة متكاملة من الخدمات عبر الرياضة والمسابح والتكنولوجيا واللاندسكيب ومناطق اللعب والصيانة، وتشمل:',
      whatWeDoProjectPrompt: 'هل لديك مشروع قادم؟',
      whatWeDoCta: 'تواصل معنا',
      whatWeDoServices: {
        turnkey: {
          label: 'تسليم مفتاح',
          title: 'إنشاء وتجهيز المنشآت الرياضية تسليم مفتاح',
          description:
            'من التصور الأولي وحتى التسليم، نتولى كافة مراحل بناء منشأتك الرياضية بأعلى جودة ومطابقة كاملة للمعايير الدولية.',
        },
        consulting: {
          label: 'الاستشارات',
          title: 'الاستشارات الهندسية والفنية',
          description:
            'يرشدك فريق خبرائنا خلال كل مرحلة من مشروعك، بدءاً من دراسات الجدوى واختيار الموقع وحتى التخطيط والتصميم وتوريد المعدات.',
        },
        development: {
          label: 'التطوير',
          title: 'التطوير الرياضي',
          description:
            'نتعاون مع المجتمعات والمؤسسات لتطوير حلول ومنشآت رياضية متكاملة تعزز المشاركة وتنشر ثقافة النشاط البدني.',
        },
        landscape: {
          label: 'اللاندسكيب',
          title: 'تحويل المساحات الخارجية',
          description:
            'يتخصص مصممونا في ابتكار مساحات خارجية مذهلة تجمع بين الجمال والوظيفة، من التصميم المبدئي وحتى التنفيذ النهائي.',
        },
      } as Record<string, { label: string; title: string; description: string }>,
      whyLead: 'لماذا تختار',
      whyAccent: 'مجموعة خاطر؟',
      whyReasons: [
        {
          id: 'experience',
          title: 'خبرة لا مثيل لها',
          description:
            'بخبرة تتجاوز 40 عاماً في المجال، نمتلك الكفاءة لتنفيذ أي مشروع منشأة رياضية مهما كان حجمه.',
        },
        {
          id: 'quality',
          title: 'الالتزام بالجودة',
          description:
            'نستخدم أجود الخامات ونستعين بأمهر الكوادر الهندسية لضمان استدامة منشأتك لسنوات طويلة.',
        },
        {
          id: 'solutions',
          title: 'حلول شاملة تحت سقف واحد',
          description: 'نقدم مجموعة متكاملة من الخدمات في مكان واحد لتوفير الوقت والتكلفة.',
        },
        {
          id: 'sustainability',
          title: 'نهج مستدام',
          description:
            'نلتزم ببناء منشآت صديقة للبيئة تقلل الأثر البيئي وتحافظ على الموارد.',
        },
        {
          id: 'passion',
          title: 'شغف حقيقي بالرياضة',
          description:
            'نشاركك الشغف بالرياضة ونكرّس جهودنا لخلق مساحات تُلهم الرياضيين في كل المستويات.',
        },
      ],
      commitmentLead: 'التزامنا',
      commitmentAccent: 'تجاهك',
      commitmentP1: 'نلتزم بتقديم حلول استثنائية تتجاوز تطلعات عملائنا في كل مشروع.',
      commitmentP2: 'نضع الاستدامة والابتكار ورضا العملاء في صميم كل ما نقوم به.',
      commitmentP3Prefix: 'بشراكتك مع',
      commitmentP3Brand: 'مجموعة خاطر',
      commitmentP3Suffix:
        '، فأنت تختار شريكاً موثوقاً بسجل حافل في تسليم منشآت رياضية بمعايير عالمية.',
      commitmentPriorities: ['الاستدامة', 'الابتكار', 'رضا العملاء'],
      commitmentStats: ['عاماً من الخبرة', 'عميل يثق بنا', 'شريكاً دولياً'],
      commitmentCtaHeading: 'انضم إلينا في بناء مستقبل الرياضة واللاندسكيب!',
      commitmentCtaText:
        'تواصل معنا اليوم لمناقشة مشروعك واكتشف كيف تساعدك مجموعة خاطر في تحويل رؤيتك إلى واقع.',
      commitmentCtaButton: 'تواصل معنا',
    },
    partnersPage: {
      bannerTitle: 'الشركاء والعلامات العالمية',
      bannerDesc:
        'شراكات مباشرة مع أكثر من 12 شركة تصنيع أوروبية وأمريكية رائدة تدعم جميع قطاعات مجموعة خاطر.',
    },
    projectsPage: {
      bannerTitle: 'أكثر من 40 عاماً من المشاريع الرائدة في المنطقة',
      bannerDesc:
        'استكشف قطاعات مجموعة خاطر المتخصصة في تنفيذ البنية التحتية الرياضية، ومناطق اللعب، واللاندسكيب، وإلكترونيات الملاعب، والمسابح الأولمبية.',
    },
    newsClientsPage: {
      bannerTitle: 'تحالفات عالمية. وإنجازات رائدة.',
      bannerDesc:
        'من مشاريع رؤية السعودية 2030 مع شركة البحر الأحمر الدولية إلى أكثر من 40 عاماً من المنشآت المتميزة وأكثر من 36 عميلاً مؤسسياً.',
    },
    careersPage: {
      bannerTitle: 'ابنِ معنا بنية تحتية رائدة',
      bannerDesc:
        'انضم إلى المهندسين والمعماريين والمخططين الذين ينفذون أكبر المجمعات الرياضية والمسابح الأولمبية واللاندسكيب في مصر والمنطقة.',
    },
    contactPage: {
      bannerTitle: 'ابدأ حواراً مع مجموعة خاطر',
      bannerDesc:
        'سواء كنت تخطط لاستاد أولمبي، أو حديقة عامة، أو مجمع مسابح، أو مشروع لاندسكيب متكامل، فريقنا الهندسي جاهز للتعاون.',
    },
  },
} as const;

export function getPageCopy(lang: SiteLang) {
  return PAGES_COPY[lang] ?? PAGES_COPY.en;
}
