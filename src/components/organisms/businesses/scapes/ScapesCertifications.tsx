import {
  Award,
  CheckCircle2,
  Droplets,
  Leaf,
  SunMedium,
  TreePine,
} from 'lucide-react';
import DivisionCertifications from '@/components/molecules/DivisionCertifications';
import { localizeScapesCertifications } from '@/constants/divisionsTranslations';
import { SCAPES_CERTIFICATIONS } from '@/constants/scapesData';
import { getServerLang } from '@/lib/i18n-server';

function renderScapesCertIcon(key: string) {
  switch (key) {
    case 'iso14001':
      return <Leaf className="h-5 w-5" />;
    case 'smartWater':
      return <Droplets className="h-5 w-5" />;
    case 'bsHardscape':
      return <Award className="h-5 w-5" />;
    case 'bsSoftscape':
      return <TreePine className="h-5 w-5" />;
    case 'iso9001':
      return <CheckCircle2 className="h-5 w-5" />;
    case 'leedSustainable':
      return <SunMedium className="h-5 w-5" />;
    default:
      return <Award className="h-5 w-5" />;
  }
}

export default async function ScapesCertifications() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionCertifications
      ariaLabel={isAr ? 'اعتمادات هندسة تنسيق المواقع' : 'Landscape Engineering Certifications'}
      theme="scapes"
      headingLead={isAr ? 'معتمدون وفق المعايير' : 'Certified to Global'}
      headingAccent={isAr ? 'الدولية للاندسكيب' : 'Landscape Norms'}
      description={
        isAr
          ? 'تلتزم كل ساحة حجرية ومساحة خضراء وشبكة ري ذكية تنفذها خاطر سكيبس بالمعايير البريطانية (BS) وأنظمة الإدارة البيئية ISO 14001 ومبادئ الاستدامة LEED.'
          : 'Every hardscape plaza, softscape ecosystem, and smart irrigation network constructed by Khater Scapes adheres to British Standards (BS), ISO 14001 environmental frameworks, and LEED sustainability principles.'
      }
      items={localizeScapesCertifications(SCAPES_CERTIFICATIONS, lang)}
      renderIcon={renderScapesCertIcon}
    />
  );
}
