import type { Metadata } from 'next';
import JsonLd from '@/components/atoms/JsonLd';
import KsaAbout from '@/components/organisms/ksa/KsaAbout';
import KsaAthletes from '@/components/organisms/ksa/KsaAthletes';
import KsaContact from '@/components/organisms/ksa/KsaContact';
import KsaFooter from '@/components/organisms/ksa/KsaFooter';
import KsaHero from '@/components/organisms/ksa/KsaHero';
import KsaNavbar from '@/components/organisms/ksa/KsaNavbar';
import KsaPartnersRibbon from '@/components/organisms/ksa/KsaPartnersRibbon';
import KsaProjects from '@/components/organisms/ksa/KsaProjects';
import { breadcrumbJsonLd, buildMetadata, SITE_URL } from '@/lib/seo';
import KsaRibbonEnd from '@/components/organisms/ksa/KsaRibbonEnd';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildMetadata({
  title: 'Khater Sports Saudi Arabia (KSA) — Sports Infrastructure & Arenas',
  description:
    'Khater Sports Saudi Arabia — Approved Red Sea Global Vendor (Amaala Triple Bay), delivering turnkey FIFA stadiums, athletic tracks, courts, and Vision 2030 sports infrastructure from Riyadh.',
  path: '/ksa',
  keywords: [
    'Khater Sports Saudi Arabia',
    'Khater Sports KSA',
    'Red Sea Global Amaala Triple Bay sports contractor',
    'Riyadh sports infrastructure',
    'Vision 2030 stadiums Saudi Arabia',
  ],
});

const ksaBranchJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Khater Sports Saudi Arabia',
  url: `${SITE_URL}/ksa`,
  areaServed: 'SA',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Riyadh',
    addressCountry: 'SA',
  },
  description:
    'Turnkey stadiums, FIFA pitches, World Athletics tracks, padel and squash courts, and Vision 2030 sports infrastructure across Saudi Arabia.',
};

export default function KsaHomePage() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-sports-light selection:text-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Gateway', path: '/' },
          { name: 'Khater Sports KSA', path: '/ksa' },
        ])}
      />
      <JsonLd data={ksaBranchJsonLd} />

      <KsaNavbar />

      <main>
        <KsaHero />
        <KsaAbout />
        <KsaPartnersRibbon />
        <KsaAthletes />
        <KsaProjects />
        <KsaContact />
        <KsaRibbonEnd />
      </main>
      <KsaFooter />
    </div>
  );
}
