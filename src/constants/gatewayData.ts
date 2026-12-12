import egProjectsBg from '@/assets/banners/projects.webp';
import egAquaticsBg from '@/assets/hero/khater-aquatics.jpg';
import egScapesBg from '@/assets/hero/khater-scape.jpg';
import ksaStadiumTrackBg from '@/assets/hero/khater-sport.jpg';
import ksaArenaBg from '@/assets/what-we-do/turnkey.webp';
import ksaCourtsBg from '@/assets/why-choose/passion.webp';
import groupMarkMain from '@/assets/logos/khater-mark-main.png';
import groupMarkTriangle from '@/assets/logos/khater-mark-triangle.png';
import sportsMarkMain from '@/assets/logos/khater-sports-main.png';
import sportsMarkTriangle from '@/assets/logos/khater-sports-triangle.png';
import type { AssetSource } from '@/lib/assets';

export type GatewaySide = 'ksa' | 'eg';

export interface GatewayRegionConfig {
  id: GatewaySide;
  ghostCode: string;
  countryLabel: string;
  brandName: string;
  href: string;
  ariaLabel: string;
  clipVar: string;
  defaultSpotlight: { x: string; y: string };
  invertMark?: boolean;
  markAspectClass: string;
  bgImages: AssetSource[];
  markMain: AssetSource;
  markTriangle: AssetSource;
  seoTitle: string;
  seoDescription: string;
}

export const GATEWAY_REGIONS: GatewayRegionConfig[] = [
  {
    id: 'ksa',
    ghostCode: 'KSA',
    countryLabel: 'Saudi Arabia',
    brandName: 'Khater Sports',
    href: '/ksa',
    ariaLabel: 'Enter Khater Sports Saudi Arabia (KSA)',
    clipVar: 'var(--ksa-clip)',
    defaultSpotlight: { x: '30%', y: '60%' },
    invertMark: false,
    markAspectClass: 'h-28 w-28 sm:h-32 sm:w-32 lg:h-40 lg:w-40',
    bgImages: [ksaStadiumTrackBg, ksaArenaBg, ksaCourtsBg],
    markMain: sportsMarkMain,
    markTriangle: sportsMarkTriangle,
    seoTitle: 'Khater Sports KSA',
    seoDescription:
      'Khater Sports Saudi Arabia (KSA) delivers FIFA, World Athletics, FIBA, ITF, and WSF-certified stadiums, courts, and Vision 2030 infrastructure including Amaala Triple Bay.',
  },
  {
    id: 'eg',
    ghostCode: 'EG',
    countryLabel: 'Egypt',
    brandName: 'Khater Group',
    href: '/eg',
    ariaLabel: 'Enter Khater Group Egypt (EG)',
    clipVar: 'var(--eg-clip)',
    defaultSpotlight: { x: '70%', y: '60%' },
    invertMark: true,
    markAspectClass: 'h-28 w-24 sm:h-32 sm:w-[110px] lg:h-40 lg:w-[138px]',
    bgImages: [egProjectsBg, egAquaticsBg, egScapesBg],
    markMain: groupMarkMain,
    markTriangle: groupMarkTriangle,
    seoTitle: 'Khater Group EG',
    seoDescription:
      'Khater Group Egypt (EG) unites five specialized engineering sectors—Sports, Play, Scapes, Tech, and Aquatics—since 1987 with 40+ years of experience.',
  },
];
