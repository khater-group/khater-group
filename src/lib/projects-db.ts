import { ALL_PROJECTS } from '@/constants/projectsData';
import type { Project as PrismaProject } from '@/generated/prisma/client';
import type { PortfolioProject } from '@/types/projects';
import type { DivisionSlug } from '@/types/site';
import { prisma } from './prisma';

export const DIVISION_NAMES: Record<DivisionSlug, string> = {
  sports: 'Khater Sports',
  play: 'Khater Play',
  scapes: 'Khater Scapes',
  tech: 'Khater Tech',
  aquatics: 'Khater Aquatics',
};

export const DIVISION_COLORS: Record<DivisionSlug, string> = {
  sports: '#DE1F26',
  play: '#DF72E8',
  scapes: '#8DC85B',
  tech: '#6481BD',
  aquatics: '#14C1E2',
};

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  return [];
}

export function mapPrismaProject(row: PrismaProject): PortfolioProject {
  return {
    id: row.id,
    divisionId: row.divisionId as DivisionSlug,
    divisionName: row.divisionName,
    name: row.name,
    client: row.client,
    location: row.location,
    year: row.year,
    category: row.category,
    scopeBadge: row.scopeBadge,
    image: row.image,
    featured: row.featured,
    summary: row.summary,
    details: toStringArray(row.details),
    tags: toStringArray(row.tags),
  };
}

export function slugifyProjectId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `project-${Date.now()}`;
}

/**
 * Fetches projects from MySQL for public pages.
 * Falls back to static ALL_PROJECTS if MySQL is not running or not yet seeded
 * so `next build` and public browsing never break.
 */
export async function getPublicProjects(): Promise<PortfolioProject[]> {
  try {
    const rows = await prisma.project.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    if (rows.length === 0) {
      return ALL_PROJECTS;
    }

    return rows.map(mapPrismaProject);
  } catch (error) {
    console.warn('[projects-db] Falling back to static ALL_PROJECTS:', error instanceof Error ? error.message : error);
    return ALL_PROJECTS;
  }
}
