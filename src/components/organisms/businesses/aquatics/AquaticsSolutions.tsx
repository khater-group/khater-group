import StandardSolutionsGrid from '@/components/molecules/StandardSolutionsGrid';
import {
  localizeAquaticsCategories,
  localizeAquaticsSolutions,
} from '@/constants/divisionsTranslations';
import { AQUATICS_CATEGORIES, AQUATICS_SOLUTIONS } from '@/constants/aquaticsData';
import { getServerLang } from '@/lib/i18n-server';

export default async function AquaticsSolutions() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <StandardSolutionsGrid
      id="aquatics-solutions"
      theme="aquatics"
      headingLead={isAr ? 'المسابح الأولمبية والترفيهية' : 'Olympic, Leisure'}
      headingAccent={isAr ? 'وأنظمة المياه' : '& Pool Systems'}
      description={
        isAr
          ? 'حمامات سباحة خرسانية ومسبقة الصنع مصممة وفق معايير FINA، متكاملة مع أنظمة التنقية والتدفئة قليلة الصيانة وإكسسوارات البطولات.'
          : 'Concrete and prefabricated swimming pools engineered to FINA standards, complete with low-maintenance filtration, heating, and competition accessories.'
      }
      categories={localizeAquaticsCategories(AQUATICS_CATEGORIES, lang)}
      solutions={localizeAquaticsSolutions(AQUATICS_SOLUTIONS, lang)}
    />
  );
}
