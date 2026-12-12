import type { Metadata } from 'next';
import JsonLd from '@/components/atoms/JsonLd';
import RegionSplitGateway from '@/components/organisms/gateway/RegionSplitGateway';
import { GATEWAY_REGIONS } from '@/constants/gatewayData';
import { buildMetadata, gatewayJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Khater Group & Khater Sports — Egypt (EG) & Saudi Arabia (KSA)',
  description:
    'Welcome to Khater (Est. 1987, 40+ years): choose Khater Sports Saudi Arabia (KSA) for championship stadiums and Vision 2030 infrastructure, or Khater Group Egypt (EG) across Sports, Play, Scapes, Tech, and Aquatics.',
  path: '/',
  keywords: [
    'Khater Group Egypt',
    'Khater Sports Saudi Arabia',
    'Khater Sports KSA',
    'Khater Group EG',
    'sports infrastructure Egypt Saudi Arabia',
    'Vision 2030 stadiums KSA',
  ],
});

export default function GatewayPage() {
  return (
    <>
      <JsonLd data={gatewayJsonLd()} />

      <div className="sr-only">
        <h1>
          Khater Group Egypt (EG) and Khater Sports Saudi Arabia (KSA) — Regional Gateway
        </h1>
        {GATEWAY_REGIONS.map((region) => (
          <section key={region.id}>
            <h2>{region.seoTitle}</h2>
            <p>{region.seoDescription}</p>
          </section>
        ))}
      </div>

      <RegionSplitGateway />
    </>
  );
}
