import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapPrismaChampionship, slugifyChampionshipId } from '@/lib/championships-db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.trim().toLowerCase() ?? '';

    const rows = await prisma.championship.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    let championships = rows.map(mapPrismaChampionship);

    if (search) {
      championships = championships.filter(
        (c) => c.name.toLowerCase().includes(search) || c.year.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({
      championships,
      total: rows.length,
    });
  } catch (error) {
    console.error('[GET /api/championships]', error);
    return NextResponse.json(
      {
        error: 'تعذر تحميل البطولات من MySQL.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name ?? '').trim();
    const year = String(body.year ?? '').trim();
    const logo = String(body.logo ?? '').trim();
    const darkSurface = Boolean(body.darkSurface);

    if (!name || !year) {
      return NextResponse.json(
        { error: 'برجاء إدخال اسم البطولة والسنة / الموقع.' },
        { status: 400 }
      );
    }

    let id = String(body.id ?? '').trim();
    id = id ? slugifyChampionshipId(id) : slugifyChampionshipId(name);

    const existing = await prisma.championship.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const maxSort = await prisma.championship.aggregate({
      _max: { sortOrder: true },
    });

    const created = await prisma.championship.create({
      data: {
        id,
        name,
        year,
        logo: logo || '/championships/logos/psa.png',
        darkSurface,
        sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
      },
    });

    return NextResponse.json({ championship: mapPrismaChampionship(created) }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/championships]', error);
    return NextResponse.json(
      {
        error: 'فشل إضافة البطولة.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
