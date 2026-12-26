import type { Metadata } from 'next';
import newsClientsBanner from '@/assets/banners/news-clients.png';
import JsonLd from '@/components/atoms/JsonLd';
import PageBanner from '@/components/molecules/PageBanner';
import ClientsSection from '@/components/organisms/home/ClientsSection';
import AmaalaSpotlightSection from '@/components/organisms/news-clients/AmaalaSpotlightSection';
import ClientSectorsSection from '@/components/organisms/news-clients/ClientSectorsSection';
import NewsMilestonesSection from '@/components/organisms/news-clients/NewsMilestonesSection';
import RegionalPresenceSection from '@/components/organisms/news-clients/RegionalPresenceSection';
import { getPageCopy } from '@/constants/pagesTranslations';
import { getServerLang } from '@/lib/i18n-server';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'News & Clients',
  description:
    'Discover Khater Group Vision 2030 Red Sea Global Amaala Triple Bay spotlight, regional presence across Egypt & Saudi Arabia, latest milestones, and 36+ institutional clients.',
  path: '/news-clients',
  keywords: [
    'Khater Group clients',
    'Amaala Triple Bay Khater',
    'Red Sea Global',
    'Khater Group news',
    'Riyadh Egypt offices',
  ],
});

export default async function NewsClientsPage() {
  const lang = await getServerLang();
  const c = getPageCopy(lang).newsClientsPage;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/eg' },
          { name: 'News & Clients', path: '/news-clients' },
        ])}
      />

      <PageBanner
        image={newsClientsBanner}
        eyebrow="News & Clients"
        title={c.bannerTitle}
        description={c.bannerDesc}
        breadcrumbs={[{ label: 'Home', to: '/eg' }, { label: 'News & Clients' }]}
        zoom
      />

      <AmaalaSpotlightSection />
      <RegionalPresenceSection />
      <ClientSectorsSection />
      <NewsMilestonesSection />
      <ClientsSection />
    </>
  );
}
