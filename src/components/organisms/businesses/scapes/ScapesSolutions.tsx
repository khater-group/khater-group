import StandardSolutionsGrid from '@/components/molecules/StandardSolutionsGrid';
import {
  localizeScapesCategories,
  localizeScapesSolutions,
} from '@/constants/divisionsTranslations';
import { SCAPES_CATEGORIES, SCAPES_SOLUTIONS } from '@/constants/scapesData';
import { getServerLang } from '@/lib/i18n-server';

export default async function ScapesSolutions() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <StandardSolutionsGrid
      id="scapes-solutions"
      theme="scapes"
      headingLead={isAr ? 'حلول الهاردسكيب' : 'Hardscape'}
      headingAccent={isAr ? 'والسوفتسكيب' : '& Softscape Solutions'}
      description={
        isAr
          ? 'تقدم خاطر سكيبس تطويراً متكاملاً للمساحات الخارجية ينقسم إلى أعمال الهاردسكيب الإنشائية المتينة وأعمال السوفتسكيب النباتية النابضة بالحياة.'
          : 'Khater Scapes provides comprehensive outdoor development divided into durable structural hardscapes and vibrant living softscapes.'
      }
      categories={localizeScapesCategories(SCAPES_CATEGORIES, lang)}
      solutions={localizeScapesSolutions(SCAPES_SOLUTIONS, lang)}
    />
  );
}
