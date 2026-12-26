import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapPrismaKsaProject } from '@/lib/ksa-projects-db';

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

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.ksaProject.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'المشروع غير موجود.' }, { status: 404 });
    }

    const body = await request.json();
    const updateData: Record<string, unknown> = {};

    if (body.name !== undefined) updateData.name = String(body.name).trim();
    if (body.nameAr !== undefined) updateData.nameAr = String(body.nameAr).trim() || null;
    if (body.logo !== undefined) updateData.logo = String(body.logo).trim() || null;
    if (body.cover !== undefined) updateData.cover = String(body.cover).trim() || null;
    if (body.gallery !== undefined) updateData.gallery = normalizeGallery(body.gallery);
    if (body.location !== undefined) updateData.location = String(body.location).trim() || null;
    if (body.locationAr !== undefined) updateData.locationAr = String(body.locationAr).trim() || null;
    if (body.category !== undefined) updateData.category = String(body.category).trim() || null;
    if (body.categoryAr !== undefined) updateData.categoryAr = String(body.categoryAr).trim() || null;
    if (body.description !== undefined) updateData.description = String(body.description).trim() || null;
    if (body.descriptionAr !== undefined) updateData.descriptionAr = String(body.descriptionAr).trim() || null;
    if (body.status !== undefined) updateData.status = body.status === 'contracted' ? 'contracted' : 'completed';
    if (body.statusLabel !== undefined) updateData.statusLabel = String(body.statusLabel).trim() || null;
    if (body.statusLabelAr !== undefined) updateData.statusLabelAr = String(body.statusLabelAr).trim() || null;
    if (body.disciplines !== undefined) updateData.disciplines = normalizeDisciplines(body.disciplines);

    const updated = await prisma.ksaProject.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ project: mapPrismaKsaProject(updated) });
  } catch (error) {
    console.error('[PATCH /api/ksa-projects/[id]]', error);
    return NextResponse.json({ error: 'فشل تحديث مشروع السعودية.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.ksaProject.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'المشروع غير موجود.' }, { status: 404 });
    }

    await prisma.ksaProject.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('[DELETE /api/ksa-projects/[id]]', error);
    return NextResponse.json({ error: 'فشل حذف مشروع السعودية.' }, { status: 500 });
  }
}
