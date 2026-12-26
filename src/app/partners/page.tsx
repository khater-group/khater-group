import type { Metadata } from 'next';
import partnersBanner from '@/assets/banners/news-clients.png';
import JsonLd from '@/components/atoms/JsonLd';
import PageBanner from '@/components/molecules/PageBanner';
import GlobalPartnersSection from '@/components/organisms/news-clients/GlobalPartnersSection';
import { getPageCopy } from '@/constants/pagesTranslations';
import { getServerLang } from '@/lib/i18n-server';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Partners & Brands',
  description:
    'Discover Khater Group’s 12+ accredited European and American manufacturing partners—including Conica, Stramatel, Bodet, ALGE-Timing, Entre-Prises, McWil, Rebound, Gezolan, Malmsten, and AstralPool.',
  path: '/partners',
  keywords: [
    'Khater Group partners',
    'International sports manufacturers Egypt',
    'Conica Switzerland',
    'Stramatel scoreboards',
    'Entre-Prises climbing',
    'Malmsten Aquatics',
    'AstralPool Egypt',
  ],
});

export default async function PartnersPage() {
  const lang = await getServerLang();
  const c = getPageCopy(lang).partnersPage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/eg' },
          { name: 'About Us', path: '/about' },
          { name: 'Partners & Brands', path: '/partners' },
        ])}
      />

      <PageBanner
        image={partnersBanner}
        eyebrow="About Us · Global Alliances"
        title={c.bannerTitle}
        description={c.bannerDesc}
        breadcrumbs={[
          { label: 'Home', to: '/eg' },
          { label: 'About Us', to: '/about' },
          { label: 'Partners & Brands' },
        ]}
        zoom
      />

      <GlobalPartnersSection />
    </>
  );
}
