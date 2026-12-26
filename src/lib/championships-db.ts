import type { Championship as PrismaChampionship } from '@/generated/prisma/client';
import { prisma } from './prisma';

export interface ChampionshipRecord {
  id: string;
  name: string;
  year: string;
  logo: string;
  darkSurface: boolean;
}

export const DEFAULT_CHAMPIONSHIPS: ChampionshipRecord[] = [
  {
    id: 'psa',
    name: 'PSA Squash Tour',
    year: '2025',
    logo: '/championships/logos/psa.png',
    darkSurface: false,
  },
  {
    id: 'cib',
    name: 'CIB Squash Open',
    year: '2024',
    logo: '/championships/logos/cib.jpg',
    darkSurface: true,
  },
  {
    id: 'egyptian-open',
    name: 'Egyptian Open',
    year: '2024',
    logo: '/championships/logos/winged-solar.webp',
    darkSurface: false,
  },
  {
    id: 'wadi-degla',
    name: 'Wadi Degla Open',
    year: '2023',
    logo: '/championships/logos/wadi_degla.png',
    darkSurface: false,
  },
  {
    id: 'black-ball',
    name: 'Black Ball Squash Open',
    year: '2023',
    logo: '/championships/logos/bb.png',
    darkSurface: false,
  },
];

export function mapPrismaChampionship(row: PrismaChampionship): ChampionshipRecord {
  return {
    id: row.id,
    name: row.name,
    year: row.year,
    logo: row.logo,
    darkSurface: row.darkSurface,
  };
}

export function slugifyChampionshipId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `championship-${Date.now()}`;
}

export async function getPublicChampionships(): Promise<ChampionshipRecord[]> {
  try {
    const rows = await prisma.championship.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    if (rows.length === 0) {
      return DEFAULT_CHAMPIONSHIPS;
    }

    return rows.map(mapPrismaChampionship);
  } catch (error) {
    console.warn(
      '[championships-db] Falling back to DEFAULT_CHAMPIONSHIPS:',
      error instanceof Error ? error.message : error
    );
    return DEFAULT_CHAMPIONSHIPS;
  }
}
