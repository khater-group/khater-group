import { Shield } from 'lucide-react';
import khaterPlayLogo from '@/assets/logos/khater-play.png';
import DivisionProjectsShowcase from '@/components/molecules/DivisionProjectsShowcase';
import { localizePlayProjects } from '@/constants/divisionsTranslations';
import { PLAY_PROJECTS } from '@/constants/playData';
import { getServerLang } from '@/lib/i18n-server';

export default async function PlayProjects() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';
  const projects = localizePlayProjects(PLAY_PROJECTS, lang);

  return (
    <DivisionProjectsShowcase
      theme="play"
      headingLead={isAr ? 'عوالم اللعب' : 'Worlds of Play'}
      headingAccent={isAr ? 'والمشاريع' : '& Projects'}
      description={
        isAr
          ? 'استكشف أبرز المجمعات السكنية والمدارس الدولية والأندية الرياضية التي تلهم فيها هندسة خاطر بلاي الأطفال في مصر والمنطقة.'
          : 'Explore premier residential compounds, international schools, and sports clubs where Khater Play engineering inspires children across Egypt and the region.'
      }
      projects={projects}
      badgeIcon={<Shield className="h-3.5 w-3.5 text-play" />}
      logo={khaterPlayLogo}
      logoAlt={isAr ? 'خاطر بلاي' : 'Khater Play'}
      footerLabel={isAr ? 'معايير السلامة EN 1176 و1177' : 'EN 1176 & 1177 Safety Standards'}
      ctaLabel={isAr ? 'تفاصيل المشروع' : 'Project Details'}
    />
  );
}
