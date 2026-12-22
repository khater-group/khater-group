import {
  Award,
  CheckCircle2,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import DivisionCertifications from '@/components/molecules/DivisionCertifications';
import { localizePlayCertifications } from '@/constants/divisionsTranslations';
import { PLAY_CERTIFICATIONS } from '@/constants/playData';
import { getServerLang } from '@/lib/i18n-server';

function renderPlayCertIcon(iconKey: string) {
  switch (iconKey) {
    case 'en1176':
      return <ShieldCheck className="h-5 w-5" />;
    case 'en1177':
      return <Layers className="h-5 w-5" />;
    case 'iso9001':
      return <Award className="h-5 w-5" />;
    case 'iso45001':
      return <CheckCircle2 className="h-5 w-5" />;
    case 'inclusive':
      return <HeartHandshake className="h-5 w-5" />;
    case 'childSafe':
      return <Sparkles className="h-5 w-5" />;
    default:
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export default async function PlayCertifications() {
  const lang = await getServerLang();
  const isAr = lang === 'ar';
  const items = localizePlayCertifications(PLAY_CERTIFICATIONS, lang);

  return (
    <DivisionCertifications
      ariaLabel={isAr ? 'اعتمادات هندسة مناطق الألعاب' : 'Playground Engineering Certifications'}
      theme="play"
      headingLead={isAr ? 'مصممة وفق معايير' : 'Engineered to European'}
      headingAccent={isAr ? 'السلامة الأوروبية' : 'Safety Standards'}
      description={
        isAr
          ? 'من الأسطح الممتصة للصدمات المعايرة وفق HIC إلى البوليمرات غير السامة، تلتزم كل بيئة ترفيهية تنفذها خاطر بلاي بمعايير السلامة الأوروبية EN 1176/1177 وشهادات ISO.'
          : 'From HIC-calibrated impact attenuating surfaces to non-toxic food-grade polymers, every recreational environment engineered by Khater Play complies with stringent European EN 1176/1177 and ISO safety norms.'
      }
      items={items}
      renderIcon={renderPlayCertIcon}
    />
  );
}
