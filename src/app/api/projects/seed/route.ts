import { NextResponse } from 'next/server';
import { ALL_PROJECTS } from '@/constants/projectsData';
import { DivisionSlug as PrismaDivisionSlug } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';

export async function POST() {
  try {
    let count = 0;

    for (let i = 0; i < ALL_PROJECTS.length; i++) {
      const p = ALL_PROJECTS[i];
      await prisma.project.upsert({
        where: { id: p.id },
        update: {
          divisionId: p.divisionId as PrismaDivisionSlug,
          divisionName: p.divisionName,
          name: p.name,
          client: p.client,
          location: p.location,
          year: p.year,
          category: p.category,
          scopeBadge: p.scopeBadge,
          image: p.image,
          featured: p.featured,
          summary: p.summary,
          details: p.details,
          tags: p.tags,
          sortOrder: i,
        },
        create: {
          id: p.id,
          divisionId: p.divisionId as PrismaDivisionSlug,
          divisionName: p.divisionName,
          name: p.name,
          client: p.client,
          location: p.location,
          year: p.year,
          category: p.category,
          scopeBadge: p.scopeBadge,
          image: p.image,
          featured: p.featured,
          summary: p.summary,
          details: p.details,
          tags: p.tags,
          sortOrder: i,
        },
      });
      count++;
    }

    return NextResponse.json({ seeded: count });
  } catch (error) {
    console.error('[POST /api/projects/seed]', error);
    return NextResponse.json(
      {
        error: 'فشل استيراد المشاريع إلى MySQL. تأكد من تشغيل MySQL وتنفيذ npx prisma db push.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
