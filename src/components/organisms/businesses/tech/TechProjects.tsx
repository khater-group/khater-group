import { Cpu } from 'lucide-react';
import khaterTechLogo from '@/assets/logos/khater-tech.png';
import DivisionProjectsShowcase from '@/components/molecules/DivisionProjectsShowcase';
import { localizeTechProjects } from '@/constants/divisionsTranslations';
import { TECH_PROJECTS } from '@/constants/techData';
import { getServerLang } from '@/lib/i18n-server';

export default async function TechProjects() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionProjectsShowcase
      theme="tech"
      headingLead={isAr ? 'صالات البطولات' : 'Championship'}
      headingAccent={isAr ? 'والمنشآت التقنية' : '& Tech Venues'}
      description={
        isAr
          ? 'من بطولات كرة السلة الدولية باستاد القاهرة إلى أنظمة توقيت المسابح المعتمدة من FINA والملاعب المضاءة في مختلف أنحاء مصر.'
          : 'From international basketball tournaments at Cairo Stadium to FINA-compliant pool timing and illuminated courts across Egypt.'
      }
      projects={localizeTechProjects(TECH_PROJECTS, lang)}
      badgeIcon={<Cpu className="h-3.5 w-3.5 text-tech" />}
      logo={khaterTechLogo}
      logoAlt={isAr ? 'خاطر تك' : 'Khater Tech'}
      footerLabel={isAr ? 'مواصفات FIBA وFINA وStramatel' : 'FIBA, FINA & Stramatel Grade'}
      ctaLabel={isAr ? 'استفسار عن مشروع' : 'Project Inquiry'}
    />
  );
}
