'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Edit3,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import Link from 'next/link';
import type { ChampionshipRecord } from '@/lib/championships-db';

interface ChampionshipFormState {
  id: string;
  name: string;
  year: string;
  logo: string;
  darkSurface: boolean;
}

const EMPTY_FORM: ChampionshipFormState = {
  id: '',
  name: '',
  year: String(new Date().getFullYear()),
  logo: '/championships/logos/psa.png',
  darkSurface: false,
};

export default function ChampionshipsManager() {
  const [championships, setChampionships] = useState<ChampionshipRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ChampionshipFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchChampionships = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/championships', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'تعذر تحميل البطولات من قاعدة البيانات.');
        setChampionships([]);
      } else {
        setChampionships(data.championships ?? []);
      }
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChampionships();
  }, [fetchChampionships]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return championships;
    return championships.filter(
      (c) => c.name.toLowerCase().includes(q) || c.year.toLowerCase().includes(q)
    );
  }, [championships, searchQuery]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(item: ChampionshipRecord) {
    setEditingId(item.id);
    setForm({
      id: item.id,
      name: item.name,
      year: item.year,
      logo: item.logo,
      darkSurface: item.darkSurface,
    });
    setError(null);
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      id: editingId ? undefined : form.id.trim() || undefined,
      name: form.name.trim(),
      year: form.year.trim(),
      logo: form.logo.trim(),
      darkSurface: form.darkSurface,
    };

    try {
      const url = editingId
        ? `/api/championships/${encodeURIComponent(editingId)}`
        : '/api/championships';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'حدث خطأ أثناء الحفظ.');
        return;
      }
      setModalOpen(false);
      await fetchChampionships();
    } catch {
      setError('تعذر الاتصال بالخادم أثناء الحفظ.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: ChampionshipRecord) {
    const confirmed = window.confirm(`هل أنت متأكد من حذف بطولة "${item.name}"؟`);
    if (!confirmed) return;

    setDeletingId(item.id);
    setError(null);
    try {
      const res = await fetch(`/api/championships/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'فشل حذف البطولة.');
        return;
      }
      await fetchChampionships();
    } catch {
      setError('تعذر الاتصال بالخادم أثناء الحذف.');
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSeed() {
    setSeeding(true);
    setError(null);
    try {
      const res = await fetch('/api/championships/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'فشل استيراد البطولات الافتراضية.');
        return;
      }
      await fetchChampionships();
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-600/20">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-black">Our Championships ({championships.length})</h2>
            <p className="text-xs text-[#5B5B5B]">
              تظهر هذه البطولات في قسم Our Championships بالصفحة الرئيسية (/eg)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/eg#championships"
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5"
          >
            معاينة في الموقع
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5 disabled:opacity-50"
          >
            {seeding ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            استيراد الافتراضي
          </button>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-black/85"
          >
            <Plus className="h-4 w-4" />
            إضافة بطولة جديدة
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="text-red-600 hover:text-red-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5B5B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم البطولة أو السنة..."
            className="w-full rounded-xl border border-black/10 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-sm text-black outline-none transition focus:border-black focus:bg-white"
          />
        </div>
        <button
          type="button"
          onClick={fetchChampionships}
          className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#F8F9FA] px-3 py-2.5 text-xs font-medium text-[#5B5B5B] transition hover:text-black"
          title="تحديث"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Championships Table */}
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#5B5B5B]">
            <Loader2 className="h-5 w-5 animate-spin" />
            جاري تحميل البطولات من MySQL...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <Trophy className="h-10 w-10 text-[#9CA3AF]" />
            <div>
              <p className="text-sm font-semibold text-black">لا توجد بطولات</p>
              <p className="mt-1 text-xs text-[#5B5B5B]">
                يمكنك إضافة بطولة جديدة أو استيراد البطولات الافتراضية.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#5B5B5B]">
                  <th className="px-5 py-3.5">الشعار</th>
                  <th className="px-4 py-3.5">اسم البطولة</th>
                  <th className="px-4 py-3.5">السنة / الموقع</th>
                  <th className="px-4 py-3.5">خلفية الشعار</th>
                  <th className="px-5 py-3.5 text-right">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition hover:bg-[#F9FAFB]">
                    <td className="px-5 py-3.5">
                      <div
                        className={`grid h-12 w-16 place-items-center overflow-hidden rounded-xl border p-1.5 ${
                          item.darkSurface ? 'border-black bg-black' : 'border-black/10 bg-white'
                        }`}
                      >
                        <img
                          src={item.logo}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-black">{item.name}</p>
                      <p className="font-mono text-[11px] text-[#6B7280]">{item.id}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#374151]">{item.year}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          item.darkSurface
                            ? 'bg-black text-white'
                            : 'border border-black/15 bg-white text-black'
                        }`}
                      >
                        {item.darkSurface ? 'خلفية داكنة' : 'خلفية بيضاء'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-black transition hover:bg-black hover:text-white"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          تعديل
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <h3 className="text-base font-semibold text-black">
                {editingId ? 'تعديل البطولة' : 'إضافة بطولة جديدة'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#5B5B5B] hover:bg-black/5 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">اسم البطولة *</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="مثال: Wadi Degla Open"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">السنة أو المكان *</label>
                <input
                  required
                  type="text"
                  value={form.year}
                  onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                  placeholder="مثال: 2025 أو Cairo Stadium"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                  رابط الشعار (Logo URL أو مسار مثل /championships/logos/psa.png)
                </label>
                <input
                  type="text"
                  value={form.logo}
                  onChange={(e) => setForm((f) => ({ ...f, logo: e.target.value }))}
                  placeholder="/championships/logos/psa.png"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              {!editingId && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                    المعرّف (Slug ID - اختياري)
                  </label>
                  <input
                    type="text"
                    value={form.id}
                    onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))}
                    placeholder="يتولد تلقائياً من الاسم"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 font-mono text-xs outline-none focus:border-black"
                  />
                </div>
              )}

              <label className="flex cursor-pointer items-center gap-2.5 pt-1">
                <input
                  type="checkbox"
                  checked={form.darkSurface}
                  onChange={(e) => setForm((f) => ({ ...f, darkSurface: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300 accent-black"
                />
                <span className="text-xs font-medium text-black">
                  استخدام خلفية داكنة للشعار (مناسب للشعارات البيضاء)
                </span>
              </label>

              <div className="flex items-center justify-end gap-2.5 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 text-xs font-medium text-black hover:bg-black/5"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-black px-5 py-2 text-xs font-semibold text-white hover:bg-black/85 disabled:opacity-50"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {editingId ? 'حفظ التعديلات' : 'إضافة البطولة'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
