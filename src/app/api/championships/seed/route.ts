import { NextResponse } from 'next/server';
import { DEFAULT_CHAMPIONSHIPS } from '@/lib/championships-db';
import { prisma } from '@/lib/prisma';

export async function POST() {
  try {
    let count = 0;

    for (let i = 0; i < DEFAULT_CHAMPIONSHIPS.length; i++) {
      const c = DEFAULT_CHAMPIONSHIPS[i];
      await prisma.championship.upsert({
        where: { id: c.id },
        update: {
          name: c.name,
          year: c.year,
          logo: c.logo,
          darkSurface: c.darkSurface,
          sortOrder: i,
        },
        create: {
          id: c.id,
          name: c.name,
          year: c.year,
          logo: c.logo,
          darkSurface: c.darkSurface,
          sortOrder: i,
        },
      });
      count++;
    }

    return NextResponse.json({ seeded: count });
  } catch (error) {
    console.error('[POST /api/championships/seed]', error);
    return NextResponse.json(
      {
        error: 'فشل استيراد البطولات الافتراضية.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
