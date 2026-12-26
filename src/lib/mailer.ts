import nodemailer from 'nodemailer';

export interface ContactEmailPayload {
  ticketNumber: string;
  division: string;
  fullName: string;
  company: string;
  email: string;
  countryCode: string;
  phone: string;
  location: string;
  timeline: string;
  projectScope: string;
  message: string;
  attachments: Array<{ name: string; size: string }>;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendContactInquiryEmail(
  payload: ContactEmailPayload
): Promise<{ sent: boolean; reason?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'contact@khater-group.com';
  const fromEmail = process.env.SMTP_FROM?.trim() || user || 'noreply@khater-group.com';

  if (!host || !user || !pass) {
    console.warn(
      '[mailer] SMTP_HOST / SMTP_USER / SMTP_PASS not configured. Skipping email dispatch; inquiry saved to MySQL.'
    );
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const attachmentsList =
    payload.attachments.length > 0
      ? payload.attachments.map((a) => `${a.name} (${a.size})`).join(', ')
      : 'None';

  const subject = `[${payload.ticketNumber}] New Engineering Inquiry — ${payload.projectScope} (${payload.company})`;

  const text = [
    `Ticket: ${payload.ticketNumber}`,
    `Division: ${payload.division}`,
    `Full Name: ${payload.fullName}`,
    `Organization: ${payload.company}`,
    `Email: ${payload.email}`,
    `Phone / WhatsApp: ${payload.countryCode} ${payload.phone}`,
    `Location: ${payload.location}`,
    `Timeline: ${payload.timeline}`,
    `Project Scope: ${payload.projectScope}`,
    `Attachments: ${attachmentsList}`,
    '',
    'Message:',
    payload.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #111827; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #000000; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #9ca3af;">Khater Group — Engineering Inquiry</p>
        <h2 style="margin: 6px 0 0; font-size: 20px;">Ticket ${escapeHtml(payload.ticketNumber)}</h2>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 160px;">Division</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.division)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Organization</td><td style="padding: 8px 0;">${escapeHtml(payload.company)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Work Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Mobile / WhatsApp</td><td style="padding: 8px 0;">${escapeHtml(payload.countryCode)} ${escapeHtml(payload.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Location</td><td style="padding: 8px 0;">${escapeHtml(payload.location)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Timeline / Stage</td><td style="padding: 8px 0;">${escapeHtml(payload.timeline)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Project Scope</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.projectScope)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Attachments</td><td style="padding: 8px 0;">${escapeHtml(attachmentsList)}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f9fafb; border-radius: 8px; border: 1px solid #e5e7eb;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #6b7280;">Detailed Specifications / Message</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(payload.message)}</p>
        </div>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: payload.email,
    subject,
    text,
    html,
  });

  return { sent: true };
}
