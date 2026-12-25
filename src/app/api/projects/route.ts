import { NextRequest, NextResponse } from 'next/server';
import { DivisionSlug as PrismaDivisionSlug } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';
import { DIVISION_NAMES, mapPrismaProject, slugifyProjectId } from '@/lib/projects-db';
import type { DivisionSlug } from '@/types/site';

const VALID_DIVISIONS: DivisionSlug[] = ['sports', 'play', 'scapes', 'tech', 'aquatics'];

function isValidDivision(value: unknown): value is DivisionSlug {
  return typeof value === 'string' && VALID_DIVISIONS.includes(value as DivisionSlug);
}

function normalizeStringArray(value: unknown): string[] {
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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const division = searchParams.get('division');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search')?.trim().toLowerCase() ?? '';

    const where: {
      divisionId?: PrismaDivisionSlug;
      featured?: boolean;
    } = {};

    if (division && division !== 'all' && isValidDivision(division)) {
      where.divisionId = division as PrismaDivisionSlug;
    }

    if (featured === 'true') {
      where.featured = true;
    } else if (featured === 'false') {
      where.featured = false;
    }

    const rows = await prisma.project.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    let projects = rows.map(mapPrismaProject);

    if (search) {
      projects = projects.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.client.toLowerCase().includes(search) ||
          p.location.toLowerCase().includes(search) ||
          p.category.toLowerCase().includes(search) ||
          p.scopeBadge.toLowerCase().includes(search)
      );
    }

    const allRows = await prisma.project.findMany({
      select: { divisionId: true, featured: true },
    });

    const divisionCounts: Record<DivisionSlug, number> = {
      sports: 0,
      play: 0,
      scapes: 0,
      tech: 0,
      aquatics: 0,
    };

    let featuredCount = 0;
    for (const r of allRows) {
      if (isValidDivision(r.divisionId)) {
        divisionCounts[r.divisionId]++;
      }
      if (r.featured) featuredCount++;
    }

    return NextResponse.json({
      projects,
      stats: {
        total: allRows.length,
        featured: featuredCount,
        divisions: divisionCounts,
      },
    });
  } catch (error) {
    console.error('[GET /api/projects]', error);
    return NextResponse.json(
      {
        error: 'تعذر الاتصال بقاعدة بيانات MySQL. تأكد من تشغيل MySQL وتنفيذ npx prisma db push.',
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
    const divisionId = body.divisionId;
    const client = String(body.client ?? '').trim();
    const location = String(body.location ?? '').trim();
    const year = String(body.year ?? '').trim();
    const category = String(body.category ?? '').trim();
    const scopeBadge = String(body.scopeBadge ?? '').trim();
    const image = String(body.image ?? '').trim();
    const summary = String(body.summary ?? '').trim();
    const featured = Boolean(body.featured);
    const details = normalizeStringArray(body.details);
    const tags = normalizeStringArray(body.tags);

    if (!name || !isValidDivision(divisionId) || !client || !location || !year || !category || !summary) {
      return NextResponse.json(
        { error: 'برجاء ملء جميع الحقول المطلوبة (الاسم، القطاع، العميل، الموقع، السنة، الفئة، الملخص).' },
        { status: 400 }
      );
    }

    let id = String(body.id ?? '').trim();
    if (!id) {
      id = slugifyProjectId(name);
    } else {
      id = slugifyProjectId(id);
    }

    const existing = await prisma.project.findUnique({ where: { id } });
    if (existing) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const maxSort = await prisma.project.aggregate({
      _max: { sortOrder: true },
    });

    const created = await prisma.project.create({
      data: {
        id,
        divisionId: divisionId as PrismaDivisionSlug,
        divisionName: DIVISION_NAMES[divisionId],
        name,
        client,
        location,
        year,
        category,
        scopeBadge: scopeBadge || category,
        image:
          image ||
          'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
        featured,
        summary,
        details,
        tags,
        sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
      },
    });

    return NextResponse.json({ project: mapPrismaProject(created) }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/projects]', error);
    return NextResponse.json(
      {
        error: 'فشل إنشاء المشروع في قاعدة البيانات.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
