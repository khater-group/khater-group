import { NextResponse } from 'next/server';
import { DEFAULT_KSA_PROJECTS } from '@/lib/ksa-projects-db';
import { prisma } from '@/lib/prisma';

export async function POST() {
  try {
    let count = 0;

    for (let i = 0; i < DEFAULT_KSA_PROJECTS.length; i++) {
      const p = DEFAULT_KSA_PROJECTS[i];
      await prisma.ksaProject.upsert({
        where: { id: p.id },
        update: {
          name: p.name,
          nameAr: p.nameAr ?? null,
          logo: typeof p.logo === 'string' ? p.logo : null,
          cover: typeof p.cover === 'string' ? p.cover : null,
          gallery: p.gallery.filter((g): g is string => typeof g === 'string'),
          location: p.location ?? null,
          locationAr: p.locationAr ?? null,
          category: p.category ?? null,
          categoryAr: p.categoryAr ?? null,
          description: p.description ?? null,
          descriptionAr: p.descriptionAr ?? null,
          status: p.status ?? 'completed',
          statusLabel: p.statusLabel ?? null,
          statusLabelAr: p.statusLabelAr ?? null,
          disciplines: (p.disciplines ?? []) as unknown as object,
          sortOrder: i,
        },
        create: {
          id: p.id,
          name: p.name,
          nameAr: p.nameAr ?? null,
          logo: typeof p.logo === 'string' ? p.logo : null,
          cover: typeof p.cover === 'string' ? p.cover : null,
          gallery: p.gallery.filter((g): g is string => typeof g === 'string'),
          location: p.location ?? null,
          locationAr: p.locationAr ?? null,
          category: p.category ?? null,
          categoryAr: p.categoryAr ?? null,
          description: p.description ?? null,
          descriptionAr: p.descriptionAr ?? null,
          status: p.status ?? 'completed',
          statusLabel: p.statusLabel ?? null,
          statusLabelAr: p.statusLabelAr ?? null,
          disciplines: (p.disciplines ?? []) as unknown as object,
          sortOrder: i,
        },
      });
      count++;
    }

    return NextResponse.json({ seeded: count });
  } catch (error) {
    console.error('[POST /api/ksa-projects/seed]', error);
    return NextResponse.json(
      {
        error: 'فشل استيراد مشاريع السعودية الافتراضية.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
