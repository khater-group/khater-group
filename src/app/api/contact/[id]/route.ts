import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const VALID_STATUSES = ['new', 'in_review', 'replied', 'archived'];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = String(body.status ?? '').trim();

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'حالة غير صالحة.' }, { status: 400 });
    }

    const existing = await prisma.contactInquiry.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'الطلب غير موجود.' }, { status: 404 });
    }

    const updated = await prisma.contactInquiry.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    console.error('[PATCH /api/contact/[id]]', error);
    return NextResponse.json({ error: 'فشل تحديث حالة الطلب.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const existing = await prisma.contactInquiry.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json({ error: 'الطلب غير موجود.' }, { status: 404 });
    }

    await prisma.contactInquiry.delete({ where: { id } });
    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('[DELETE /api/contact/[id]]', error);
    return NextResponse.json({ error: 'فشل حذف الطلب.' }, { status: 500 });
  }
}
