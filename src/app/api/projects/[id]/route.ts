import { NextRequest, NextResponse } from 'next/server';
import { DivisionSlug as PrismaDivisionSlug } from '@/generated/prisma/client';
import { prisma } from '@/lib/prisma';
import { DIVISION_NAMES, mapPrismaProject } from '@/lib/projects-db';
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

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const project = await prisma.project.findUnique({ where: { id } });

    if (!project) {
      return NextResponse.json({ error: 'المشروع غير موجود.' }, { status: 404 });
    }

    return NextResponse.json({ project: mapPrismaProject(project) });
  } catch (error) {
    console.error('[GET /api/projects/[id]]', error);
    return NextResponse.json(
      { error: 'تعذر قراءة بيانات المشروع.' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.project.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'المشروع غير موجود.' }, { status: 404 });
    }

    const body = await request.json();
    const updateData: Record<string, unknown> = {};

    if (body.divisionId !== undefined) {
      const div: unknown = body.divisionId;
      if (!isValidDivision(div)) {
        return NextResponse.json({ error: 'القطاع غير صالح.' }, { status: 400 });
      }
      updateData.divisionId = div as PrismaDivisionSlug;
      updateData.divisionName = DIVISION_NAMES[div];
    }

    if (body.name !== undefined) updateData.name = String(body.name).trim();
    if (body.client !== undefined) updateData.client = String(body.client).trim();
    if (body.location !== undefined) updateData.location = String(body.location).trim();
    if (body.year !== undefined) updateData.year = String(body.year).trim();
    if (body.category !== undefined) updateData.category = String(body.category).trim();
    if (body.scopeBadge !== undefined) updateData.scopeBadge = String(body.scopeBadge).trim();
    if (body.image !== undefined) updateData.image = String(body.image).trim();
    if (body.summary !== undefined) updateData.summary = String(body.summary).trim();
    if (body.featured !== undefined) updateData.featured = Boolean(body.featured);
    if (body.details !== undefined) updateData.details = normalizeStringArray(body.details);
    if (body.tags !== undefined) updateData.tags = normalizeStringArray(body.tags);

    const updated = await prisma.project.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ project: mapPrismaProject(updated) });
  } catch (error) {
    console.error('[PATCH /api/projects/[id]]', error);
    return NextResponse.json(
      { error: 'فشل تحديث المشروع.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.project.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'المشروع غير موجود.' }, { status: 404 });
    }

    await prisma.project.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('[DELETE /api/projects/[id]]', error);
    return NextResponse.json(
      { error: 'فشل حذف المشروع.' },
      { status: 500 }
    );
  }
}
