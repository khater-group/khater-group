import {
  Droplets,
  Layers,
  ShieldCheck,
  Thermometer,
  Timer,
  Waves,
} from 'lucide-react';
import DivisionCertifications from '@/components/molecules/DivisionCertifications';
import { localizeAquaticsCertifications } from '@/constants/divisionsTranslations';
import { AQUATICS_CERTIFICATIONS } from '@/constants/aquaticsData';
import { getServerLang } from '@/lib/i18n-server';

function renderAquaticsCertIcon(key: string) {
  switch (key) {
    case 'fina':
      return <Waves className="h-5 w-5" />;
    case 'structural':
      return <Layers className="h-5 w-5" />;
    case 'mechanical':
      return <Droplets className="h-5 w-5" />;
    case 'timingSync':
      return <Timer className="h-5 w-5" />;
    case 'thermal':
      return <Thermometer className="h-5 w-5" />;
    case 'deckSafety':
      return <ShieldCheck className="h-5 w-5" />;
    default:
      return <Waves className="h-5 w-5" />;
  }
}

export default async function AquaticsCertifications() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';

  return (
    <DivisionCertifications
      ariaLabel={isAr ? 'اعتمادات حمامات السباحة والألعاب المائية' : 'Swimming Pools & Aquatics Certifications'}
      theme="aquatics"
      headingLead={isAr ? 'معتمدون وفق معايير' : 'Certified to World Aquatics &'}
      headingAccent={isAr ? 'السباحة الأولمبية والدولية' : 'Olympic Standards'}
      description={
        isAr
          ? 'كل حمام سباحة أولمبي ومجمع مائي ترفيهي ومحطة تنقية ميكانيكية تنفذها خاطر أكواتيكس مبنية وفق اشتراطات World Aquatics (FINA) ومعايير DIN.'
          : 'Every Olympic competition swimming pool, leisure aquatic complex, and commercial MEP filtration plant engineered by Khater Aquatics is constructed strictly compliant with World Aquatics (FINA) and DIN norms.'
      }
      items={localizeAquaticsCertifications(AQUATICS_CERTIFICATIONS, lang)}
      renderIcon={renderAquaticsCertIcon}
    />
  );
}
