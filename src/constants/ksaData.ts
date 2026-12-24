import flagImg from '@/assets/ksa/athletes/flag.webp';
import footballImg from '@/assets/ksa/athletes/football.png';
import tennisImg from '@/assets/ksa/athletes/tennis.png';
import basketballImg from '@/assets/ksa/athletes/basketball.png';
import squashImg from '@/assets/ksa/athletes/squash.png';
import volleyballImg from '@/assets/ksa/athletes/volleyball.png';
import skylineImg from '@/assets/ksa/khater-sport_3.png';

import project1Logo from '@/assets/ksa/projects/project-1/logo.png';
import project1Cover from '@/assets/ksa/projects/project-1/cover.png';
import project1G1 from '@/assets/ksa/projects/project-1/1.jpg';
import project1G2 from '@/assets/ksa/projects/project-1/2.jpg';
import project1G3 from '@/assets/ksa/projects/project-1/3.webp';

import project2Logo from '@/assets/ksa/projects/project-2/logo.png';
import project2Cover from '@/assets/ksa/projects/project-2/cover.webp';
import project2G1 from '@/assets/ksa/projects/project-2/1.webp';
import project2G2 from '@/assets/ksa/projects/project-2/2.jpeg';

import project3Logo from '@/assets/ksa/projects/project-3/logo.png';
import project3Cover from '@/assets/ksa/projects/project-3/cover.jpg';
import project3G1 from '@/assets/ksa/projects/project-3/1.jpg';
import project3G2 from '@/assets/ksa/projects/project-3/2.jpg';
import project3G3 from '@/assets/ksa/projects/project-3/3.jpg';
import project3G4 from '@/assets/ksa/projects/project-3/4.jpg';

import project4Logo from '@/assets/ksa/projects/project-4/tmg.webp';

import partnerFlagLogo from '@/assets/ksa/partners/flag.webp';
import partnerEmblemLogo from '@/assets/ksa/partners/emblem.webp';
import partnerAmaalaLogo from '@/assets/ksa/partners/amaala.webp';
import partnerRedSeaLogo from '@/assets/ksa/partners/red-sea-global.webp';
import partnerRedconLogo from '@/assets/ksa/partners/redcon.webp';
import tmgLogo from '@/assets/ksa/partners/tmg.webp';


import type {
  KsaAthleteItem,
  KsaCourtPlan,
  KsaNavLinkItem,
  KsaPartnerItem,
  KsaPrinciple,
  KsaProjectItem,
  KsaStat,
} from '@/types/ksa';

export const KSA_SKYLINE_IMG = skylineImg;
export const KSA_FLAG_IMG = flagImg;

export const KSA_PRINCIPLES: KsaPrinciple[] = [
  {
    title: 'Our mission',
    text: 'To create innovative, sustainable solutions that inspire growth, connect people and elevate every experience.',
  },
  {
    title: 'Our vision',
    text: 'To lead in sports flooring and landscaping, turning spaces into thriving places for performance, recreation and community.',
  },
];

export const KSA_STATS: KsaStat[] = [
  { value: 3000, from: 0, suffix: '+', label: 'Delivered projects' },
  { value: 40, from: 0, suffix: '+', label: 'Years of heritage' },
  { value: 2030, from: 0, suffix: '', label: 'Vision aligned' },
];

const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const C = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

export const KSA_COURTS: KsaCourtPlan[] = [
  {
    name: 'Football',
    lines: [R(8, 8, 184, 104), 'M100 8V112', C(100, 60, 14), R(8, 34, 28, 52), R(164, 34, 28, 52)],
  },
  {
    name: 'Hockey',
    lines: [
      'M20 8H180a12 12 0 0 1 12 12V100a12 12 0 0 1-12 12H20a12 12 0 0 1-12-12V20A12 12 0 0 1 20 8z',
      'M100 8V112',
      'M54 8V112',
      'M146 8V112',
      'M8 32a28 28 0 0 1 0 56',
      'M192 32a28 28 0 0 0 0 56',
    ],
  },
  {
    name: 'Tennis',
    lines: [R(20, 23, 160, 74), 'M20 32H180', 'M20 88H180', 'M100 23V97', 'M57 32V88', 'M143 32V88', 'M57 60H143'],
  },
  {
    name: 'Basketball',
    lines: [
      R(16, 15, 168, 90),
      'M100 15V105',
      C(100, 60, 12),
      R(16, 45, 35, 30),
      R(149, 45, 35, 30),
      'M51 45a15 15 0 0 1 0 30',
      'M149 45a15 15 0 0 0 0 30',
      'M16 25H30a38 38 0 0 1 0 70H16',
      'M184 25H170a38 38 0 0 0 0 70H184',
    ],
  },
  { name: 'Volleyball', lines: [R(30, 25, 140, 70), 'M100 25V95', 'M77 25V95', 'M123 25V95'] },
  { name: 'Padel', lines: [R(30, 25, 140, 70), 'M100 25V95', 'M51 25V95', 'M149 25V95', 'M51 60H149'] },
  {
    name: 'Athletics',
    lines: [
      'M60 20H140a40 40 0 0 1 0 80H60a40 40 0 0 1 0-80z',
      'M60 32H140a28 28 0 0 1 0 56H60a28 28 0 0 1 0-56z',
      'M60 44H140a16 16 0 0 1 0 32H60a16 16 0 0 1 0-32z',
      'M100 20V44',
    ],
  },
];

export const KSA_ATHLETES: KsaAthleteItem[] = [
  { id: 'football', name: 'Football', src: footballImg, offsetY: 0 },
  { id: 'tennis', name: 'Tennis', src: tennisImg, offsetY: 0 },
  { id: 'basketball', name: 'Basketball', src: basketballImg, offsetY: 0 },
  { id: 'squash', name: 'Squash', src: squashImg, offsetY: -6 },
  { id: 'volleyball', name: 'Volleyball', src: volleyballImg, offsetY: 0 },
];

export const KSA_PROJECTS: KsaProjectItem[] = [
  {
    id: 'amaala',
    name: 'Amaala',
    logo: project1Logo,
    cover: project1Cover,
    gallery: [project1G1, project1G2, project1G3],
    location: 'Riyadh',
    category: 'Football Stadium',
  },
  {
    id: 'red-sea',
    name: 'Red Sea',
    logo: project2Logo,
    cover: project2Cover,
    gallery: [project2G1, project2G2],
    location: 'Jeddah',
    category: 'Multi-sport Complex',
  },
  {
    id: 'redcon',
    name: 'Redcon',
    logo: project3Logo,
    cover: project3Cover,
    gallery: [project3G1, project3G2, project3G3, project3G4],
    location: 'NEOM',
    category: 'Athletics Venue',
  },
  {
    id: 'tmg-ksa',
    name: 'TMG',
    nameAr: 'TMG',
    logo: project4Logo,
    cover: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1400&q=80',
    gallery: [],
    location: 'Saudi Arabia',
    locationAr: 'المملكة العربية السعودية',
    category: 'Strategic Partnership',
    categoryAr: 'شراكة استراتيجية',
    status: 'contracted',
    statusLabel: 'In Progress · Contracted',
    statusLabelAr: 'قيد الإنشاء · مرحلة التعاقد',
    disciplines: [
      { en: 'Padel', ar: 'بادل' },
      { en: 'Pickleball', ar: 'بيكل بول' },
      { en: 'Racket Courts', ar: 'ملاعب المضرب' },
    ],
    description:
      'New strategic partnership currently in the contracting and construction phase across Saudi Arabia, delivering Padel, Pickleball, and Racket Courts.',
    descriptionAr:
      'شراكة استراتيجية جديدة حالياً في مرحلة التعاقد والإنشاء بالمملكة العربية السعودية، لتنفيذ ملاعب البادل والبيكل بول وملاعب المضرب.',
  },
];

export const KSA_PARTNERS: KsaPartnerItem[] = [
  { id: 'flag', label: 'Saudi Arabia', src: partnerFlagLogo, size: 'h-9 lg:h-11' },
  { id: 'emblem', label: 'Kingdom of Saudi Arabia', src: partnerEmblemLogo, size: 'h-12 lg:h-16' },
  { id: 'amaala', label: 'Amaala', src: partnerAmaalaLogo, size: 'h-10 lg:h-12' },
  { id: 'red-sea', label: 'Red Sea Global', src: partnerRedSeaLogo, size: 'h-9 lg:h-11' },
  { id: 'redcon', label: 'Redcon Construction', src: partnerRedconLogo, size: 'h-8 lg:h-10' },
  { id: 'tmg', label: 'TMG', src: tmgLogo, size: 'h-8 lg:h-10' },
];

export const KSA_NAV_LINKS: KsaNavLinkItem[] = [
  { label: 'About Us', sectionId: 'ksa-overview' },
  { label: 'Saudi Vision', sectionId: 'ksa-athletes' },
  { label: 'Projects', sectionId: 'ksa-projects' },
  { label: 'Contact', sectionId: 'ksa-contact' },
];
