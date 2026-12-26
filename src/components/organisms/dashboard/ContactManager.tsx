'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Loader2,
  Mail,
  MailWarning,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';

interface ContactInquiryItem {
  id: string;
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
  status: string;
  emailSent: boolean;
  createdAt: string;
}

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  new: { label: 'جديد', className: 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20' },
  in_review: { label: 'قيد المراجعة', className: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20' },
  replied: { label: 'تم الرد', className: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20' },
  archived: { label: 'مؤرشف', className: 'bg-gray-100 text-gray-600 ring-1 ring-gray-400/20' },
};

export default function ContactManager() {
  const [inquiries, setInquiries] = useState<ContactInquiryItem[]>([]);
  const [stats, setStats] = useState({ total: 0, newCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiryItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'تعذر تحميل طلبات التواصل.');
        setInquiries([]);
      } else {
        setInquiries(data.inquiries ?? []);
        if (data.stats) setStats(data.stats);
      }
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.ticketNumber.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.projectScope.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, searchQuery]);

  async function handleStatusChange(id: string, newStatus: string) {
    try {
      const res = await fetch(`/api/contact/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        await fetchInquiries();
        if (selectedInquiry?.id === id) {
          setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
        }
      }
    } catch {
      setError('تعذر تحديث الحالة.');
    }
  }

  async function handleDelete(item: ContactInquiryItem) {
    const confirmed = window.confirm(`هل أنت متأكد من حذف الطلب ${item.ticketNumber}؟`);
    if (!confirmed) return;

    setDeletingId(item.id);
    setError(null);
    try {
      const res = await fetch(`/api/contact/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'فشل حذف الطلب.');
        return;
      }
      if (selectedInquiry?.id === item.id) {
        setSelectedInquiry(null);
      }
      await fetchInquiries();
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-600/20">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-black">طلبات التواصل ({stats.total})</h2>
              {stats.newCount > 0 && (
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  {stats.newCount} جديد
                </span>
              )}
            </div>
            <p className="text-xs text-[#5B5B5B]">
              الطلبات المرسلة من صفحة /contact تُحفظ هنا وتُرسل إلى{' '}
              <span className="font-mono text-black">contact@khater-group.com</span>
            </p>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5 md:self-auto"
        >
          عرض صفحة Contact
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="text-red-600 hover:text-red-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search & Status Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5B5B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث برقم التذكرة، الاسم، الشركة، البريد، أو المشروع..."
            className="w-full rounded-xl border border-black/10 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-sm text-black outline-none transition focus:border-black focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-black/10 bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-medium text-black outline-none focus:border-black"
          >
            <option value="all">كل الحالات</option>
            <option value="new">جديد</option>
            <option value="in_review">قيد المراجعة</option>
            <option value="replied">تم الرد</option>
            <option value="archived">مؤرشف</option>
          </select>

          <button
            type="button"
            onClick={fetchInquiries}
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#F8F9FA] px-3 py-2.5 text-xs font-medium text-[#5B5B5B] transition hover:text-black"
            title="تحديث"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#5B5B5B]">
            <Loader2 className="h-5 w-5 animate-spin" />
            جاري تحميل طلبات التواصل...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <Mail className="h-10 w-10 text-[#9CA3AF]" />
            <div>
              <p className="text-sm font-semibold text-black">لا توجد طلبات تواصل</p>
              <p className="mt-1 text-xs text-[#5B5B5B]">
                ستظهر هنا أي رسائل يتم إرسالها من نموذج التواصل في صفحة Contact.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#5B5B5B]">
                  <th className="px-5 py-3.5">التذكرة / التاريخ</th>
                  <th className="px-4 py-3.5">العميل والشركة</th>
                  <th className="px-4 py-3.5">القطاع والسكوب</th>
                  <th className="px-4 py-3.5">حالة الإيميل</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-5 py-3.5 text-right">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-sm">
                {filtered.map((item) => {
                  const statusMeta = STATUS_LABELS[item.status] ?? STATUS_LABELS.new;
                  return (
                    <tr key={item.id} className="transition hover:bg-[#F9FAFB]">
                      <td className="px-5 py-3.5">
                        <p className="font-mono text-xs font-bold text-black">{item.ticketNumber}</p>
                        <p className="mt-0.5 text-[11px] text-[#6B7280]">
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-black">{item.fullName}</p>
                        <p className="text-xs text-[#5B5B5B]">{item.company}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#6B7280]">{item.email}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-block rounded-full bg-black/5 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-black">
                          {item.division}
                        </span>
                        <p className="mt-1 truncate text-xs text-[#374151] max-w-[240px]">
                          {item.projectScope}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        {item.emailSent ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            أُرسل للميل
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800"
                            title="تأكد من إعداد بيانات SMTP في ملف .env"
                          >
                            <MailWarning className="h-3 w-3" />
                            محفوظ فقط (SMTP)
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold outline-none ${statusMeta.className}`}
                        >
                          <option value="new">جديد</option>
                          <option value="in_review">قيد المراجعة</option>
                          <option value="replied">تم الرد</option>
                          <option value="archived">مؤرشف</option>
                        </select>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedInquiry(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-black transition hover:bg-black hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            التفاصيل
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            disabled={deletingId === item.id}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                          >
                            {deletingId === item.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Details Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <div>
                <p className="font-mono text-xs text-[#6B7280]">{selectedInquiry.ticketNumber}</p>
                <h3 className="text-base font-semibold text-black">{selectedInquiry.projectScope}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="rounded-lg p-1.5 text-[#5B5B5B] hover:bg-black/5 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6 text-sm">
              <div className="grid grid-cols-1 gap-3 rounded-xl bg-[#F8F9FA] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">الاسم</p>
                  <p className="font-medium text-black">{selectedInquiry.fullName}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">الشركة / المؤسسة</p>
                  <p className="font-medium text-black">{selectedInquiry.company}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">البريد الإلكتروني</p>
                  <a href={`mailto:${selectedInquiry.email}`} className="font-mono text-xs text-blue-700 underline">
                    {selectedInquiry.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">الهاتف / واتساب</p>
                  <p className="flex items-center gap-1 font-mono text-xs text-black">
                    <Phone className="h-3.5 w-3.5" />
                    {selectedInquiry.countryCode} {selectedInquiry.phone}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">الموقع</p>
                  <p className="flex items-center gap-1 text-xs text-black">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedInquiry.location}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase text-[#6B7280]">الجدول الزمني</p>
                  <p className="text-xs text-black">{selectedInquiry.timeline}</p>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase text-[#6B7280]">تفاصيل المشروع / الرسالة</p>
                <div className="whitespace-pre-wrap rounded-xl border border-black/10 bg-white p-4 text-sm leading-relaxed text-[#111827]">
                  {selectedInquiry.message}
                </div>
              </div>

              {selectedInquiry.attachments.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold uppercase text-[#6B7280]">المرفقات</p>
                  <ul className="space-y-1 text-xs text-[#374151]">
                    {selectedInquiry.attachments.map((att, idx) => (
                      <li key={idx} className="rounded-lg border border-black/10 px-3 py-2">
                        {att.name} <span className="text-[#6B7280]">({att.size})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
