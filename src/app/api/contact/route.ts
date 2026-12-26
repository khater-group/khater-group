import { NextRequest, NextResponse } from 'next/server';
import { sendContactInquiryEmail } from '@/lib/mailer';
import { prisma } from '@/lib/prisma';

export interface ContactAttachment {
  name: string;
  size: string;
}

function normalizeAttachments(value: unknown): ContactAttachment[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is { name?: unknown; size?: unknown } => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      name: String(item.name ?? '').trim(),
      size: String(item.size ?? '').trim(),
    }))
    .filter((item) => Boolean(item.name));
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status')?.trim();
    const search = searchParams.get('search')?.trim().toLowerCase() ?? '';

    const where: { status?: string } = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    const rows = await prisma.contactInquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    const allCounts = await prisma.contactInquiry.findMany({
      select: { status: true },
    });

    let inquiries = rows.map((row) => ({
      ...row,
      attachments: normalizeAttachments(row.attachments),
    }));

    if (search) {
      inquiries = inquiries.filter(
        (i) =>
          i.ticketNumber.toLowerCase().includes(search) ||
          i.fullName.toLowerCase().includes(search) ||
          i.company.toLowerCase().includes(search) ||
          i.email.toLowerCase().includes(search) ||
          i.projectScope.toLowerCase().includes(search) ||
          i.location.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({
      inquiries,
      stats: {
        total: allCounts.length,
        newCount: allCounts.filter((r) => r.status === 'new').length,
      },
    });
  } catch (error) {
    console.error('[GET /api/contact]', error);
    return NextResponse.json(
      {
        error: 'تعذر تحميل طلبات التواصل من MySQL.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const division = String(body.division ?? 'general').trim();
    const fullName = String(body.fullName ?? '').trim();
    const company = String(body.company ?? '').trim();
    const email = String(body.email ?? '').trim();
    const countryCode = String(body.countryCode ?? '+20').trim();
    const phone = String(body.phone ?? '').trim();
    const location = String(body.location ?? '').trim();
    const timeline = String(body.timeline ?? 'Execution Within 3 Months').trim();
    const projectScope = String(body.projectScope ?? '').trim();
    const message = String(body.message ?? '').trim();
    const attachments = normalizeAttachments(body.attachments);

    if (!fullName || !company || !email || !phone || !location || !projectScope || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const ticketNumber = `KH-${Math.floor(100000 + Math.random() * 900000)}`;

    let emailSent = false;
    try {
      const mailRes = await sendContactInquiryEmail({
        ticketNumber,
        division,
        fullName,
        company,
        email,
        countryCode,
        phone,
        location,
        timeline,
        projectScope,
        message,
        attachments,
      });
      emailSent = mailRes.sent;
    } catch (mailError) {
      console.error('[POST /api/contact] Email send failed:', mailError);
    }

    const created = await prisma.contactInquiry.create({
      data: {
        ticketNumber,
        division,
        fullName,
        company,
        email,
        countryCode,
        phone,
        location,
        timeline,
        projectScope,
        message,
        attachments: attachments as unknown as object,
        status: 'new',
        emailSent,
      },
    });

    return NextResponse.json(
      {
        ticketNumber: created.ticketNumber,
        emailSent: created.emailSent,
        inquiry: {
          ...created,
          attachments,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/contact]', error);
    return NextResponse.json(
      {
        error: 'Failed to submit inquiry. Please try again.',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
