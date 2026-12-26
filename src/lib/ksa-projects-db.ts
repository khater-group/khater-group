import type { KsaProject as PrismaKsaProject } from '@/generated/prisma/client';
import type { KsaProjectDiscipline, KsaProjectItem } from '@/types/ksa';
import { prisma } from './prisma';

export const DEFAULT_KSA_PROJECTS: KsaProjectItem[] = [
  {
    id: 'amaala',
    name: 'Amaala',
    logo: '/ksa/projects/project-1/logo.png',
    cover: '/ksa/projects/project-1/cover.png',
    gallery: [
      '/ksa/projects/project-1/1.jpg',
      '/ksa/projects/project-1/2.jpg',
      '/ksa/projects/project-1/3.webp',
    ],
    location: 'Riyadh',
    category: 'Football Stadium',
    status: 'completed',
    disciplines: [],
  },
  {
    id: 'red-sea',
    name: 'Red Sea',
    logo: '/ksa/projects/project-2/logo.png',
    cover: '/ksa/projects/project-2/cover.webp',
    gallery: [
      '/ksa/projects/project-2/1.webp',
      '/ksa/projects/project-2/2.jpeg',
    ],
    location: 'Jeddah',
    category: 'Multi-sport Complex',
    status: 'completed',
    disciplines: [],
  },
  {
    id: 'redcon',
    name: 'Redcon',
    logo: '/ksa/projects/project-3/logo.png',
    cover: '/ksa/projects/project-3/cover.jpg',
    gallery: [
      '/ksa/projects/project-3/1.jpg',
      '/ksa/projects/project-3/2.jpg',
      '/ksa/projects/project-3/3.jpg',
      '/ksa/projects/project-3/4.jpg',
    ],
    location: 'NEOM',
    category: 'Athletics Venue',
    status: 'completed',
    disciplines: [],
  },
  {
    id: 'tmg-ksa',
    name: 'TMG',
    nameAr: 'TMG',
    logo: '/ksa/projects/project-4/tmg.webp',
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

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function toDisciplines(value: unknown): KsaProjectDiscipline[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is { en?: unknown; ar?: unknown } => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      en: String(item.en ?? '').trim(),
      ar: String(item.ar ?? item.en ?? '').trim(),
    }))
    .filter((item) => Boolean(item.en));
}

export function mapPrismaKsaProject(row: PrismaKsaProject): KsaProjectItem {
  return {
    id: row.id,
    name: row.name,
    nameAr: row.nameAr ?? undefined,
    logo: row.logo ?? undefined,
    cover: row.cover ?? undefined,
    gallery: toStringArray(row.gallery),
    location: row.location ?? undefined,
    locationAr: row.locationAr ?? undefined,
    category: row.category ?? undefined,
    categoryAr: row.categoryAr ?? undefined,
    description: row.description ?? undefined,
    descriptionAr: row.descriptionAr ?? undefined,
    status: row.status === 'contracted' ? 'contracted' : 'completed',
    statusLabel: row.statusLabel ?? undefined,
    statusLabelAr: row.statusLabelAr ?? undefined,
    disciplines: toDisciplines(row.disciplines),
  };
}

export function slugifyKsaProjectId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `ksa-project-${Date.now()}`;
}

export async function getPublicKsaProjects(): Promise<KsaProjectItem[]> {
  try {
    const rows = await prisma.ksaProject.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    if (rows.length === 0) {
      return DEFAULT_KSA_PROJECTS;
    }

    return rows.map(mapPrismaKsaProject);
  } catch (error) {
    console.warn(
      '[ksa-projects-db] Falling back to DEFAULT_KSA_PROJECTS:',
      error instanceof Error ? error.message : error
    );
    return DEFAULT_KSA_PROJECTS;
  }
}
