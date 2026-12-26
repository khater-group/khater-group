'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  Edit3,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { resolveAssetSrc } from '@/lib/assets';
import type { KsaProjectItem } from '@/types/ksa';

interface KsaFormState {
  id: string;
  name: string;
  nameAr: string;
  location: string;
  locationAr: string;
  category: string;
  categoryAr: string;
  status: 'completed' | 'contracted';
  statusLabel: string;
  statusLabelAr: string;
  logo: string;
  cover: string;
  galleryText: string;
  disciplinesText: string;
  description: string;
  descriptionAr: string;
}

const EMPTY_FORM: KsaFormState = {
  id: '',
  name: '',
  nameAr: '',
  location: 'Riyadh',
  locationAr: 'الرياض',
  category: 'Sports Infrastructure',
  categoryAr: 'البنية التحتية الرياضية',
  status: 'completed',
  statusLabel: '',
  statusLabelAr: '',
  logo: '/ksa/projects/project-1/logo.png',
  cover: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1400&q=80',
  galleryText: '',
  disciplinesText: '',
  description: '',
  descriptionAr: '',
};

function itemToForm(item: KsaProjectItem): KsaFormState {
  return {
    id: item.id,
    name: item.name,
    nameAr: item.nameAr ?? '',
    location: item.location ?? '',
    locationAr: item.locationAr ?? '',
    category: item.category ?? '',
    categoryAr: item.categoryAr ?? '',
    status: item.status ?? 'completed',
    statusLabel: item.statusLabel ?? '',
    statusLabelAr: item.statusLabelAr ?? '',
    logo: typeof item.logo === 'string' ? item.logo : '',
    cover: typeof item.cover === 'string' ? item.cover : '',
    galleryText: item.gallery.filter((g): g is string => typeof g === 'string').join('\n'),
    disciplinesText: (item.disciplines ?? []).map((d) => d.en).join(', '),
    description: item.description ?? '',
    descriptionAr: item.descriptionAr ?? '',
  };
}

export default function KsaProjectsManager() {
  const [projects, setProjects] = useState<KsaProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<KsaFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ksa-projects', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'تعذر تحميل مشاريع السعودية.');
        setProjects([]);
      } else {
        setProjects(data.projects ?? []);
      }
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.nameAr && p.nameAr.toLowerCase().includes(q)) ||
        (p.location && p.location.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q))
    );
  }, [projects, searchQuery]);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(item: KsaProjectItem) {
    setEditingId(item.id);
    setForm(itemToForm(item));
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
      nameAr: form.nameAr.trim(),
      location: form.location.trim(),
      locationAr: form.locationAr.trim(),
      category: form.category.trim(),
      categoryAr: form.categoryAr.trim(),
      status: form.status,
      statusLabel: form.statusLabel.trim(),
      statusLabelAr: form.statusLabelAr.trim(),
      logo: form.logo.trim(),
      cover: form.cover.trim(),
      gallery: form.galleryText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      disciplines: form.disciplinesText
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
      description: form.description.trim(),
      descriptionAr: form.descriptionAr.trim(),
    };

    try {
      const url = editingId
        ? `/api/ksa-projects/${encodeURIComponent(editingId)}`
        : '/api/ksa-projects';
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
      await fetchProjects();
    } catch {
      setError('تعذر الاتصال بالخادم أثناء الحفظ.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: KsaProjectItem) {
    const confirmed = window.confirm(`هل أنت متأكد من حذف مشروع "${item.name}"؟`);
    if (!confirmed) return;

    setDeletingId(item.id);
    setError(null);
    try {
      const res = await fetch(`/api/ksa-projects/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'فشل حذف المشروع.');
        return;
      }
      await fetchProjects();
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setDeletingId(null);
    }
  }

  async function handleSeed() {
    setSeeding(true);
    setError(null);
    try {
      const res = await fetch('/api/ksa-projects/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'فشل استيراد مشاريع السعودية الافتراضية.');
        return;
      }
      await fetchProjects();
    } catch {
      setError('تعذر الاتصال بالخادم.');
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-black">
              مشاريع السعودية — Built across the Kingdom ({projects.length})
            </h2>
            <p className="text-xs text-[#5B5B5B]">
              تظهر هذه المشاريع في قسم Our Projects بصفحة المملكة (/ksa)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/ksa#ksa-projects"
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5"
          >
            معاينة صفحة KSA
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
            إضافة مشروع KSA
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

      {/* Search */}
      <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5B5B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم المشروع، المدينة، أو الفئة..."
            className="w-full rounded-xl border border-black/10 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-sm text-black outline-none transition focus:border-black focus:bg-white"
          />
        </div>
        <button
          type="button"
          onClick={fetchProjects}
          className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#F8F9FA] px-3 py-2.5 text-xs font-medium text-[#5B5B5B] transition hover:text-black"
          title="تحديث"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#5B5B5B]">
            <Loader2 className="h-5 w-5 animate-spin" />
            جاري تحميل مشاريع السعودية...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <Building2 className="h-10 w-10 text-[#9CA3AF]" />
            <div>
              <p className="text-sm font-semibold text-black">لا توجد مشاريع KSA</p>
              <p className="mt-1 text-xs text-[#5B5B5B]">يمكنك إضافة مشروع جديد أو استيراد المشاريع الافتراضية.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-black/10 bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#5B5B5B]">
                  <th className="px-5 py-3.5">المشروع</th>
                  <th className="px-4 py-3.5">الموقع</th>
                  <th className="px-4 py-3.5">الفئة</th>
                  <th className="px-4 py-3.5">الحالة</th>
                  <th className="px-4 py-3.5">المعرض</th>
                  <th className="px-5 py-3.5 text-right">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition hover:bg-[#F9FAFB]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3.5">
                        {item.cover && (
                          <img
                            src={resolveAssetSrc(item.cover)}
                            alt={item.name}
                            className="h-12 w-16 shrink-0 rounded-lg border border-black/10 object-cover bg-black/5"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-black">{item.name}</p>
                          <p className="font-mono text-[11px] text-[#6B7280]">{item.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="flex items-center gap-1 text-xs text-black">
                        <MapPin className="h-3.5 w-3.5 text-[#6B7280]" />
                        {item.location || 'Saudi Arabia'}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#374151]">{item.category || '—'}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          item.status === 'contracted'
                            ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-600/20'
                            : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                        }`}
                      >
                        {item.status === 'contracted' ? 'قيد التعاقد / الإنشاء' : 'منفذ'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#5B5B5B]">
                      {item.gallery.length} صور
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
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-white px-6 py-4">
              <h3 className="text-base font-semibold text-black">
                {editingId ? 'تعديل مشروع السعودية' : 'إضافة مشروع السعودية'}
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">اسم المشروع (EN) *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Amaala"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">اسم المشروع (AR)</label>
                  <input
                    type="text"
                    value={form.nameAr}
                    onChange={(e) => setForm((f) => ({ ...f, nameAr: e.target.value }))}
                    placeholder="أمالا"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">المدينة / الموقع (EN)</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder="Riyadh / Jeddah / NEOM"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">المدينة / الموقع (AR)</label>
                  <input
                    type="text"
                    value={form.locationAr}
                    onChange={(e) => setForm((f) => ({ ...f, locationAr: e.target.value }))}
                    placeholder="الرياض / جدة / نيوم"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الفئة (EN)</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    placeholder="Football Stadium"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الحالة</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, status: e.target.value as 'completed' | 'contracted' }))
                    }
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  >
                    <option value="completed">منفذ (Completed)</option>
                    <option value="contracted">قيد الإنشاء / التعاقد (Contracted)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">صورة الغلاف (Cover URL)</label>
                  <input
                    type="text"
                    value={form.cover}
                    onChange={(e) => setForm((f) => ({ ...f, cover: e.target.value }))}
                    placeholder="/ksa/projects/project-1/cover.png"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">شعار المشروع (Logo URL)</label>
                  <input
                    type="text"
                    value={form.logo}
                    onChange={(e) => setForm((f) => ({ ...f, logo: e.target.value }))}
                    placeholder="/ksa/projects/project-1/logo.png"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                  صور المعرض (Gallery — رابط في كل سطر)
                </label>
                <textarea
                  rows={3}
                  value={form.galleryText}
                  onChange={(e) => setForm((f) => ({ ...f, galleryText: e.target.value }))}
                  placeholder="/ksa/projects/project-1/1.jpg&#10;/ksa/projects/project-1/2.jpg"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 font-mono text-xs outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                  التخصصات (Disciplines — مفصولة بفاصلة ,)
                </label>
                <input
                  type="text"
                  value={form.disciplinesText}
                  onChange={(e) => setForm((f) => ({ ...f, disciplinesText: e.target.value }))}
                  placeholder="Padel, Pickleball, Racket Courts"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الوصف (EN)</label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الوصف (AR)</label>
                  <textarea
                    rows={2}
                    value={form.descriptionAr}
                    onChange={(e) => setForm((f) => ({ ...f, descriptionAr: e.target.value }))}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>
              </div>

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
                  {editingId ? 'حفظ التعديلات' : 'إضافة المشروع'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
