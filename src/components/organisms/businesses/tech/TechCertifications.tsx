import { Cpu, ShieldCheck, Sun, Timer, Tv, Waves } from 'lucide-react';
import DivisionCertifications from '@/components/molecules/DivisionCertifications';
import { localizeTechCertifications } from '@/constants/divisionsTranslations';
import { TECH_CERTIFICATIONS } from '@/constants/techData';
import { getServerLang } from '@/lib/i18n-server';

function renderTechCertIcon(key: string) {
  switch (key) {
    case 'fiba':
      return <Tv className="h-5 w-5" />;
    case 'stramatel':
      return <Cpu className="h-5 w-5" />;
    case 'finaTiming':
      return <Waves className="h-5 w-5" />;
    case 'iaafTiming':
      return <Timer className="h-5 w-5" />;
    case 'enLighting':
      return <Sun className="h-5 w-5" />;
    case 'ipProtection':
      return <ShieldCheck className="h-5 w-5" />;
    default:
      return <Cpu className="h-5 w-5" />;
  }
}

export default async function TechCertifications() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionCertifications
      ariaLabel={isAr ? 'اعتمادات الإلكترونيات الرياضية والإنارة' : 'Sports Electronics & Lighting Certifications'}
      theme="tech"
      headingLead={isAr ? 'معتمدون وفق المعايير' : 'Accredited to International'}
      headingAccent={isAr ? 'التقنية الدولية' : 'Technology Standards'}
      description={
        isAr
          ? 'من مكعبات الفيديو المعتمدة من FIBA وأنظمة التوقيت بالمللي ثانية إلى إنارة البث الرياضي EN 12193، تدمج خاطر تك تجهيزات معتمدة لصالات البطولات الكبرى.'
          : 'From FIBA-approved arena video cubes and millisecond touchpad timing to EN 12193 broadcast lighting, Khater Tech integrates certified hardware engineered for premier competition venues.'
      }
      items={localizeTechCertifications(TECH_CERTIFICATIONS, lang)}
      renderIcon={renderTechCertIcon}
    />
  );
}
