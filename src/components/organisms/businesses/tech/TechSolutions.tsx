import StandardSolutionsGrid from '@/components/molecules/StandardSolutionsGrid';
import {
  localizeTechCategories,
  localizeTechSolutions,
} from '@/constants/divisionsTranslations';
import { TECH_CATEGORIES, TECH_SOLUTIONS } from '@/constants/techData';
import { getServerLang } from '@/lib/i18n-server';

export default async function TechSolutions() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <StandardSolutionsGrid
      id="tech-solutions"
      theme="tech"
      headingLead={isAr ? 'أنظمة الصالات' : 'Arena Systems'}
      headingAccent={isAr ? 'والحلول التقنية' : '& Tech Solutions'}
      description={
        isAr
          ? 'لوحات نتائج إلكترونية معتمدة من الاتحادات الدولية، ومكعبات فيديو LED، ولوحات لمس للسباحة بدقة المللي ثانية، وإنارة ملاعب عالية الكفاءة لمنشآت المنافسات.'
          : 'Federation-compliant electronic scoreboards, LED video cubes, millisecond swimming touchpads, and high-efficiency court lighting engineered for competitive venues.'
      }
      categories={localizeTechCategories(TECH_CATEGORIES, lang)}
      solutions={localizeTechSolutions(TECH_SOLUTIONS, lang)}
    />
  );
}
