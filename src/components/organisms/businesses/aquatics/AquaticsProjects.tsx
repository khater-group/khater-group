import { Waves } from 'lucide-react';
import khaterAquaticsLogo from '@/assets/logos/khater-aquatics.png';
import DivisionProjectsShowcase from '@/components/molecules/DivisionProjectsShowcase';
import { localizeAquaticsProjects } from '@/constants/divisionsTranslations';
import { AQUATICS_PROJECTS } from '@/constants/aquaticsData';
import { getServerLang } from '@/lib/i18n-server';

export default async function AquaticsProjects() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionProjectsShowcase
      theme="aquatics"
      headingLead={isAr ? 'مسابح البطولات' : 'Championship Pools'}
      headingAccent={isAr ? 'وسابقة الأعمال' : '& Portfolio'}
      description={
        isAr
          ? 'مشاريع حمامات سباحة أولمبية وأندية ومدارس دولية منفذة وموثقة من خاطر في مختلف أنحاء مصر.'
          : 'Verified Olympic, club, and international school swimming pool projects delivered by Khater across Egypt.'
      }
      projects={localizeAquaticsProjects(AQUATICS_PROJECTS, lang)}
      badgeIcon={<Waves className="h-3.5 w-3.5 text-aquatics" />}
      logo={khaterAquaticsLogo}
      logoAlt={isAr ? 'خاطر أكواتيكس' : 'Khater Aquatics'}
      footerLabel={isAr ? 'معايير World Aquatics (FINA)' : 'World Aquatics (FINA) Standards'}
      ctaLabel={isAr ? 'استفسار عن مشروع' : 'Project Inquiry'}
    />
  );
}
