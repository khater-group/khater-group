import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapPrismaKsaProject, slugifyKsaProjectId } from '@/lib/ksa-projects-db';

function normalizeGallery(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeDisciplines(value: unknown): Array<{ en: string; ar: string }> {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') {
          const clean = item.trim();
          return clean ? { en: clean, ar: clean } : null;
        }
        if (item && typeof item === 'object') {
          const obj = item as { en?: unknown; ar?: unknown };
          const en = String(obj.en ?? '').trim();
          const ar = String(obj.ar ?? en).trim();
          return en ? { en, ar } : null;
        }
        return null;
      })
      .filter((item): item is { en: string; ar: string } => Boolean(item));
  }
  if (typeof value === 'string') {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean)
      .map((en) => ({ en, ar: en }));
  }
  return [];
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.trim().toLowerCase() ?? '';
    const status = searchParams.get('status')?.trim();

    const where: { status?: string } = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    const rows = await prisma.ksaProject.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    let projects = rows.map(mapPrismaKsaProject);

    if (search) {
      projects = projects.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          (p.nameAr && p.nameAr.toLowerCase().includes(search)) ||
          (p.location && p.location.toLowerCase().includes(search)) ||
          (p.category && p.category.toLowerCase().includes(search))
      );
    }

    return NextResponse.json({
      projects,
      total: rows.length,
    });
  } catch (error) {
    console.error('[GET /api/ksa-projects]', error);
    return NextResponse.json(
      {
        error: 'تعذر تحميل مشاريع السعودية من MySQL.',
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

    if (!name) {
      return NextResponse.json({ error: 'برجاء إدخال اسم المشروع.' }, { status: 400 });
    }

    let id = String(body.id ?? '').trim();
    id = id ? slugifyKsaProjectId(id) : slugifyKsaProjectId(name);

    const existing = await prisma.ksaProject.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const maxSort = await prisma.ksaProject.aggregate({
      _max: { sortOrder: true },
    });

    const status = body.status === 'contracted' ? 'contracted' : 'completed';

    const created = await prisma.ksaProject.create({
      data: {
        id,
        name,
        nameAr: String(body.nameAr ?? '').trim() || null,
        logo: String(body.logo ?? '').trim() || null,
        cover:
          String(body.cover ?? '').trim() ||
          'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1400&q=80',
        gallery: normalizeGallery(body.gallery),
        location: String(body.location ?? '').trim() || null,
        locationAr: String(body.locationAr ?? '').trim() || null,
        category: String(body.category ?? '').trim() || null,
        categoryAr: String(body.categoryAr ?? '').trim() || null,
        description: String(body.description ?? '').trim() || null,
        descriptionAr: String(body.descriptionAr ?? '').trim() || null,
        status,
        statusLabel: String(body.statusLabel ?? '').trim() || null,
        statusLabelAr: String(body.statusLabelAr ?? '').trim() || null,
        disciplines: normalizeDisciplines(body.disciplines),
        sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
      },
    });

    return NextResponse.json({ project: mapPrismaKsaProject(created) }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/ksa-projects]', error);
    return NextResponse.json(
      {
        error: 'فشل إضافة مشروع السعودية.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
