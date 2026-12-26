import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { mapPrismaChampionship } from '@/lib/championships-db';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.championship.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'البطولة غير موجودة.' }, { status: 404 });
    }

    const body = await request.json();
    const updateData: Record<string, unknown> = {};

    if (body.name !== undefined) updateData.name = String(body.name).trim();
    if (body.year !== undefined) updateData.year = String(body.year).trim();
    if (body.logo !== undefined) updateData.logo = String(body.logo).trim();
    if (body.darkSurface !== undefined) updateData.darkSurface = Boolean(body.darkSurface);

    const updated = await prisma.championship.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ championship: mapPrismaChampionship(updated) });
  } catch (error) {
    console.error('[PATCH /api/championships/[id]]', error);
    return NextResponse.json({ error: 'فشل تحديث البطولة.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.championship.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'البطولة غير موجودة.' }, { status: 404 });
    }

    await prisma.championship.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('[DELETE /api/championships/[id]]', error);
    return NextResponse.json({ error: 'فشل حذف البطولة.' }, { status: 500 });
  }
}
