import { Shield } from 'lucide-react';
import khaterScapesLogo from '@/assets/logos/khater-scapes.png';
import DivisionProjectsShowcase from '@/components/molecules/DivisionProjectsShowcase';
import { localizeScapesProjects } from '@/constants/divisionsTranslations';
import { SCAPES_PROJECTS } from '@/constants/scapesData';
import { getServerLang } from '@/lib/i18n-server';

export default async function ScapesProjects() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionProjectsShowcase
      theme="scapes"
      headingLead={isAr ? 'مشاهد حية' : 'Living Vistas'}
      headingAccent={isAr ? 'وقطاعات المشاريع' : '& Project Domains'}
      description={
        isAr
          ? 'استكشف أبرز قطاعات تنسيق المواقع والبيئات الخارجية المتكاملة التي نفذتها خاطر سكيبس في المنتجعات الساحلية والمجتمعات السكنية والساحات التجارية والأندية.'
          : 'Explore signature landscape sectors and outdoor master environments engineered by Khater Scapes across coastal resorts, residential communities, commercial plazas, and sporting campuses.'
      }
      projects={localizeScapesProjects(SCAPES_PROJECTS, lang)}
      badgeIcon={<Shield className="h-3.5 w-3.5 text-scapes" />}
      logo={khaterScapesLogo}
      logoAlt={isAr ? 'خاطر سكيبس' : 'Khater Scapes'}
      footerLabel={isAr ? 'معايير BS وISO لتنسيق المواقع' : 'BS & ISO Landscape Standards'}
      ctaLabel={isAr ? 'استفسار عن مشروع' : 'Project Inquiry'}
    />
  );
}
