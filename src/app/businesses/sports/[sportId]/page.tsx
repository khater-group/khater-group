import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/atoms/JsonLd';
import BusinessDetailBanner from '@/components/molecules/BusinessDetailBanner';
import SportNavigator from '@/components/organisms/sport-detail/SportNavigator';
import SportProjects from '@/components/organisms/sport-detail/SportProjects';
import SportSystems from '@/components/organisms/sport-detail/SportSystems';
import { COURTS } from '@/constants/sportsDisciplines';
import {
  getSportCategoryLabel,
  getSportDetailTitle,
  localizeSportDiscipline,
} from '@/constants/sportsDetailTranslations';
import { resolveAssetSrc } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

interface SportDetailPageProps {
  params: Promise<{ sportId: string }>;
}

export function generateStaticParams() {
  return COURTS.map((court) => ({
    sportId: court.id,
  }));
}

export async function generateMetadata({ params }: SportDetailPageProps): Promise<Metadata> {
  const { sportId } = await params;
  const lang = await getServerLang();
  const rawSport = COURTS.find((c) => c.id === sportId);

  if (!rawSport) {
    return buildMetadata({
      title: lang === 'ar' ? 'التخصص الرياضي غير موجود' : 'Sport Discipline Not Found',
      description:
        lang === 'ar'
          ? 'تعذر العثور على التخصص الرياضي المطلوب.'
          : 'The requested sport facility discipline could not be found.',
      path: `/businesses/sports/${sportId}`,
    });
  }

  const sport = localizeSportDiscipline(rawSport, lang);
  const title = getSportDetailTitle(sport, lang);

  return buildMetadata({
    title: lang === 'ar' ? `${title} — خاطر سبورتس` : `${title} — Khater Sports`,
    description: sport.description,
    path: `/businesses/sports/${sport.id}`,
    keywords: [
      `${sport.name} courts Egypt`,
      `${sport.name} surface systems`,
      'Khater Sports',
      sport.category,
      sport.badge || '',
    ].filter(Boolean),
    image: sport.cover ? resolveAssetSrc(sport.cover) : undefined,
  });
}

export default async function SportDetailPage({ params }: SportDetailPageProps) {
  const { sportId } = await params;
  const curIdx = COURTS.findIndex((c) => c.id === sportId);

  if (curIdx === -1) {
    notFound();
  }

  const lang = await getServerLang();
  const isAr = lang === 'ar';

  const sport = localizeSportDiscipline(COURTS[curIdx], lang);
  const prevSport = localizeSportDiscipline(COURTS[(curIdx - 1 + COURTS.length) % COURTS.length], lang);
  const nextSport = localizeSportDiscipline(COURTS[(curIdx + 1) % COURTS.length], lang);

  const homeLabel = isAr ? 'الرئيسية' : 'Home';
  const sportsLabel = isAr ? 'خاطر سبورتس' : 'Khater Sports';
  const detailTitle = getSportDetailTitle(sport, lang);
  const categoryLabel = getSportCategoryLabel(sport.category, lang);

  return (
    <div className="min-h-screen bg-white text-brand-black selection:bg-sports-light selection:text-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: homeLabel, path: '/eg' },
          { name: sportsLabel, path: '/businesses/sports' },
          { name: sport.name, path: `/businesses/sports/${sport.id}` },
        ])}
      />

      <BusinessDetailBanner
        image={sport.cover}
        breadcrumbs={[
          { label: homeLabel, to: '/eg' },
          { label: sportsLabel, to: '/businesses/sports' },
          { label: sport.name },
        ]}
        eyebrow={sport.badge || categoryLabel}
        title={detailTitle}
        description={sport.description}
        accentColor="#DE1F26"
        specsTitle={isAr ? 'ملف التخصص' : 'Discipline Profile'}
        specs={[
          { label: isAr ? 'التصنيف' : 'Category', value: categoryLabel },
          {
            label: isAr ? 'المشاريع المنفذة' : 'Delivered Projects',
            value:
              sport.projects?.length > 0
                ? isAr
                  ? `${sport.projects.length} مواقع`
                  : `${sport.projects.length} Venues`
                : null,
            highlight: true,
          },
          {
            label: isAr ? 'الأنظمة المعتمدة' : 'Approved Systems',
            value:
              sport.systems?.length > 0
                ? isAr
                  ? `${sport.systems.length} أنظمة`
                  : `${sport.systems.length} Surfaces`
                : null,
          },
          { label: isAr ? 'المعيار' : 'Standard', value: sport.badge },
        ]}
      />

      <SportSystems key={`systems-${sport.id}`} sport={sport} />
      <SportProjects key={`projects-${sport.id}`} sport={sport} />
      <SportNavigator prevSport={prevSport} nextSport={nextSport} />
    </div>
  );
}
