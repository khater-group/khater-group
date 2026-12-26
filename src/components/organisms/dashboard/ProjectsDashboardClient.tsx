'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Database,
  Edit3,
  FolderKanban,
  Loader2,
  Mail,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '@/types/projects';
import type { DivisionSlug } from '@/types/site';
import ChampionshipsManager from './ChampionshipsManager';
import ContactManager from './ContactManager';
import KsaProjectsManager from './KsaProjectsManager';

interface DashboardStats {
  total: number;
  featured: number;
  divisions: Record<DivisionSlug, number>;
}

interface ProjectFormState {
  id: string;
  divisionId: DivisionSlug;
  name: string;
  client: string;
  location: string;
  year: string;
  category: string;
  scopeBadge: string;
  image: string;
  featured: boolean;
  summary: string;
  detailsText: string;
  tagsText: string;
}

const DIVISIONS: { id: DivisionSlug; name: string; color: string }[] = [
  { id: 'sports', name: 'Khater Sports', color: '#DE1F26' },
  { id: 'play', name: 'Khater Play', color: '#DF72E8' },
  { id: 'scapes', name: 'Khater Scapes', color: '#8DC85B' },
  { id: 'tech', name: 'Khater Tech', color: '#6481BD' },
  { id: 'aquatics', name: 'Khater Aquatics', color: '#14C1E2' },
];

const DIVISION_COLOR_MAP: Record<DivisionSlug, string> = {
  sports: '#DE1F26',
  play: '#DF72E8',
  scapes: '#8DC85B',
  tech: '#6481BD',
  aquatics: '#14C1E2',
};

const EMPTY_FORM: ProjectFormState = {
  id: '',
  divisionId: 'sports',
  name: '',
  client: '',
  location: '',
  year: String(new Date().getFullYear()),
  category: '',
  scopeBadge: '',
  image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
  featured: false,
  summary: '',
  detailsText: '',
  tagsText: '',
};

function projectToForm(project: PortfolioProject): ProjectFormState {
  return {
    id: project.id,
    divisionId: project.divisionId,
    name: project.name,
    client: project.client,
    location: project.location,
    year: project.year,
    category: project.category,
    scopeBadge: project.scopeBadge,
    image: project.image,
    featured: project.featured,
    summary: project.summary,
    detailsText: project.details.join('\n'),
    tagsText: project.tags.join(', '),
  };
}

export default function ProjectsDashboardClient() {
  const [activeTab, setActiveTab] = useState<'projects' | 'ksa' | 'championships' | 'contact'>('projects');
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    featured: 0,
    divisions: { sports: 0, play: 0, scapes: 0, tech: 0, aquatics: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [divisionFilter, setDivisionFilter] = useState<'all' | DivisionSlug>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setDbError(null);
    try {
      const res = await fetch('/api/projects', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        setDbError(data.error || 'تعذر تحميل المشاريع من قاعدة البيانات.');
        setProjects([]);
      } else {
        setProjects(data.projects ?? []);
        if (data.stats) {
          setStats(data.stats);
        }
      }
    } catch {
      setDbError('تعذر الاتصال بالخادم. تأكد من تشغيل Next.js و MySQL.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (divisionFilter !== 'all' && project.divisionId !== divisionFilter) {
        return false;
      }
      if (featuredOnly && !project.featured) {
        return false;
      }
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.scopeBadge.toLowerCase().includes(q)
      );
    });
  }, [projects, divisionFilter, featuredOnly, searchQuery]);

  function openCreateModal() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setActionError(null);
    setModalOpen(true);
  }

  function openEditModal(project: PortfolioProject) {
    setEditingId(project.id);
    setForm(projectToForm(project));
    setActionError(null);
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setActionError(null);

    const payload = {
      id: editingId ? undefined : form.id.trim() || undefined,
      divisionId: form.divisionId,
      name: form.name.trim(),
      client: form.client.trim(),
      location: form.location.trim(),
      year: form.year.trim(),
      category: form.category.trim(),
      scopeBadge: form.scopeBadge.trim(),
      image: form.image.trim(),
      featured: form.featured,
      summary: form.summary.trim(),
      details: form.detailsText
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
      tags: form.tagsText
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      const url = editingId ? `/api/projects/${encodeURIComponent(editingId)}` : '/api/projects';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'حدث خطأ أثناء الحفظ.');
        return;
      }
      setModalOpen(false);
      await fetchProjects();
    } catch {
      setActionError('تعذر الاتصال بالخادم أثناء الحفظ.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project: PortfolioProject) {
    const confirmed = window.confirm(`هل أنت متأكد من حذف مشروع "${project.name}"؟`);
    if (!confirmed) return;

    setDeletingId(project.id);
    setActionError(null);
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(project.id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'فشل حذف المشروع.');
        return;
      }
      await fetchProjects();
    } catch {
      setActionError('تعذر الاتصال بالخادم أثناء الحذف.');
    } finally {
      setDeletingId(null);
    }
  }

  async function handleToggleFeatured(project: PortfolioProject) {
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(project.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !project.featured }),
      });
      if (res.ok) {
        await fetchProjects();
      }
    } catch {
      // silent retry via refresh
    }
  }

  async function handleSeed() {
    setSeeding(true);
    setActionError(null);
    try {
      const res = await fetch('/api/projects/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error || 'فشل استيراد المشاريع الافتراضية.');
        return;
      }
      await fetchProjects();
    } catch {
      setActionError('تعذر الاتصال بالخادم أثناء الاستيراد.');
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#111827]">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-black text-white shadow-sm">
              <FolderKanban className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold tracking-tight text-black">
                  Khater Group — Projects Dashboard
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-600/20">
                  <Database className="h-3 w-3" />
                  MySQL + Prisma
                </span>
              </div>
              <p className="text-xs text-[#5B5B5B]">
                إدارة مشاريع المحفظة (إضافة، تعديل، حذف، تمييز) مرتبطة مباشرة بقاعدة البيانات
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeTab === 'projects' && (
              <>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5"
                >
                  عرض صفحة المشاريع
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleSeed}
                  disabled={seeding}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs font-medium text-black transition hover:bg-black/5 disabled:opacity-50"
                  title="استيراد المشاريع الافتراضية إلى MySQL"
                >
                  {seeding ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                  استيراد المشاريع الافتراضية
                </button>

                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-black/85"
                >
                  <Plus className="h-4 w-4" />
                  إضافة مشروع جديد
                </button>
              </>
            )}
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mx-auto flex max-w-[1380px] gap-2 border-t border-black/5 px-5 py-2.5 sm:px-8">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'projects'
                ? 'bg-black text-white shadow-sm'
                : 'text-[#5B5B5B] hover:bg-black/5 hover:text-black'
            }`}
          >
            <FolderKanban className="h-3.5 w-3.5" />
            المشاريع (Projects)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ksa')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'ksa'
                ? 'bg-black text-white shadow-sm'
                : 'text-[#5B5B5B] hover:bg-black/5 hover:text-black'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            مشاريع السعودية (KSA)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('championships')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'championships'
                ? 'bg-black text-white shadow-sm'
                : 'text-[#5B5B5B] hover:bg-black/5 hover:text-black'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            البطولات (Our Championships)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              activeTab === 'contact'
                ? 'bg-black text-white shadow-sm'
                : 'text-[#5B5B5B] hover:bg-black/5 hover:text-black'
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            طلبات التواصل (Contact)
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1380px] space-y-6 px-5 py-7 sm:px-8">
        {activeTab === 'ksa' ? (
          <KsaProjectsManager />
        ) : activeTab === 'championships' ? (
          <ChampionshipsManager />
        ) : activeTab === 'contact' ? (
          <ContactManager />
        ) : (
          <>
        {/* DB Connection Error Banner */}
        {dbError && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold">{dbError}</p>
                  <p className="text-xs text-amber-900/80">
                    تأكد من تشغيل MySQL محلياً، وإنشاء قاعدة بيانات باسم{' '}
                    <code className="rounded bg-amber-200/60 px-1.5 py-0.5 font-mono">khater_group</code>{' '}
                    (أو تعديل <code className="rounded bg-amber-200/60 px-1.5 py-0.5 font-mono">DATABASE_URL</code> في{' '}
                    <code className="rounded bg-amber-200/60 px-1.5 py-0.5 font-mono">.env</code>)، ثم تشغيل:
                  </p>
                  <pre className="overflow-x-auto rounded-lg bg-amber-950/90 px-3 py-2 font-mono text-xs text-amber-100">
                    npx prisma db push && npm run db:seed
                  </pre>
                </div>
              </div>
              <button
                type="button"
                onClick={fetchProjects}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-amber-800"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                إعادة المحاولة
              </button>
            </div>
          </div>
        )}

        {actionError && (
          <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            <span>{actionError}</span>
            <button type="button" onClick={() => setActionError(null)} className="text-red-600 hover:text-red-900">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Stats Row */}
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#5B5B5B]">إجمالي المشاريع</p>
            <p className="mt-2 text-2xl font-bold text-black">{stats.total}</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#5B5B5B]">المشاريع المميزة</p>
            <p className="mt-2 flex items-center gap-1.5 text-2xl font-bold text-amber-600">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
              {stats.featured}
            </p>
          </div>
          {DIVISIONS.map((div) => (
            <button
              key={div.id}
              type="button"
              onClick={() => setDivisionFilter((prev) => (prev === div.id ? 'all' : div.id))}
              className={`rounded-2xl border p-4 text-left shadow-sm transition ${
                divisionFilter === div.id
                  ? 'border-black bg-black text-white'
                  : 'border-black/10 bg-white hover:border-black/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: div.color }} />
                <p
                  className={`truncate text-[11px] font-semibold uppercase tracking-wider ${
                    divisionFilter === div.id ? 'text-white/80' : 'text-[#5B5B5B]'
                  }`}
                >
                  {div.name.replace('Khater ', '')}
                </p>
              </div>
              <p className="mt-2 text-2xl font-bold">{stats.divisions[div.id] ?? 0}</p>
            </button>
          ))}
        </section>

        {/* Filters & Search */}
        <section className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B5B5B]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم المشروع، العميل، الموقع، أو الفئة..."
              className="w-full rounded-xl border border-black/10 bg-[#F8F9FA] py-2.5 pl-10 pr-4 text-sm text-black outline-none transition focus:border-black focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={divisionFilter}
              onChange={(e) => setDivisionFilter(e.target.value as 'all' | DivisionSlug)}
              className="rounded-xl border border-black/10 bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-medium text-black outline-none focus:border-black"
            >
              <option value="all">كل القطاعات</option>
              {DIVISIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                featuredOnly
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-black/10 bg-[#F8F9FA] text-[#5B5B5B] hover:text-black'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${featuredOnly ? 'fill-amber-400 text-amber-500' : ''}`} />
              المميزة فقط
            </button>

            <button
              type="button"
              onClick={fetchProjects}
              className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-[#F8F9FA] px-3 py-2.5 text-xs font-medium text-[#5B5B5B] transition hover:text-black"
              title="تحديث"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </section>

        {/* Projects Table */}
        <section className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-20 text-sm text-[#5B5B5B]">
              <Loader2 className="h-5 w-5 animate-spin" />
              جاري تحميل المشاريع من MySQL...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <FolderKanban className="h-10 w-10 text-[#9CA3AF]" />
              <div>
                <p className="text-sm font-semibold text-black">لا توجد مشاريع مطابقة</p>
                <p className="mt-1 text-xs text-[#5B5B5B]">
                  {stats.total === 0 && !dbError
                    ? 'قاعدة البيانات فارغة حالياً. يمكنك استيراد المشاريع الافتراضية أو إضافة مشروع جديد.'
                    : 'جرب تغيير الفلتر أو البحث بكلمة أخرى.'}
                </p>
              </div>
              {stats.total === 0 && !dbError && (
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={handleSeed}
                    disabled={seeding}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 px-4 py-2 text-xs font-semibold text-black hover:bg-black/5"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    استيراد المشاريع الافتراضية
                  </button>
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white hover:bg-black/85"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    إضافة مشروع
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-black/10 bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#5B5B5B]">
                    <th className="px-5 py-3.5">المشروع</th>
                    <th className="px-4 py-3.5">القطاع</th>
                    <th className="px-4 py-3.5">العميل والموقع</th>
                    <th className="px-4 py-3.5">الفئة / السكوب</th>
                    <th className="px-4 py-3.5">السنة</th>
                    <th className="px-4 py-3.5 text-center">مميز</th>
                    <th className="px-5 py-3.5 text-right">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 text-sm">
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="transition hover:bg-[#F9FAFB]">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="h-12 w-16 shrink-0 rounded-lg border border-black/10 object-cover bg-black/5"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-black max-w-[260px]">{project.name}</p>
                            <p className="truncate font-mono text-[11px] text-[#6B7280] max-w-[260px]">
                              {project.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs font-medium text-black">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: DIVISION_COLOR_MAP[project.divisionId] }}
                          />
                          {project.divisionName}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="truncate text-xs font-medium text-black max-w-[220px]">{project.client}</p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#6B7280]">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="truncate max-w-[200px]">{project.location}</span>
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-xs font-medium text-black">{project.category}</p>
                        <p className="mt-0.5 text-[11px] text-[#6B7280]">{project.scopeBadge}</p>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#374151]">{project.year}</td>
                      <td className="px-4 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleFeatured(project)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg transition hover:bg-black/5"
                          title={project.featured ? 'إزالة من المميزة' : 'تعيين كمميز'}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              project.featured ? 'fill-amber-400 text-amber-500' : 'text-gray-300'
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(project)}
                            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-black transition hover:bg-black hover:text-white"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            تعديل
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(project)}
                            disabled={deletingId === project.id}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                          >
                            {deletingId === project.id ? (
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
        </section>
          </>
        )}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-white px-6 py-4">
              <h2 className="text-base font-semibold text-black">
                {editingId ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#5B5B5B] hover:bg-black/5 hover:text-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-6">
              {actionError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {actionError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">اسم المشروع *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="مثال: Cairo International Stadium"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">القطاع (Division) *</label>
                  <select
                    value={form.divisionId}
                    onChange={(e) => setForm((f) => ({ ...f, divisionId: e.target.value as DivisionSlug }))}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">العميل (Client) *</label>
                  <input
                    required
                    type="text"
                    value={form.client}
                    onChange={(e) => setForm((f) => ({ ...f, client: e.target.value }))}
                    placeholder="Ministry of Youth & Sports"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الموقع (Location) *</label>
                  <input
                    required
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder="Cairo, Egypt"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الفئة (Category) *</label>
                  <input
                    required
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    placeholder="Stadiums & Football"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">الاعتماد / السكوب (Scope Badge)</label>
                  <input
                    type="text"
                    value={form.scopeBadge}
                    onChange={(e) => setForm((f) => ({ ...f, scopeBadge: e.target.value }))}
                    placeholder="FIFA Quality Pro"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#374151]">السنة (Year) *</label>
                  <input
                    required
                    type="text"
                    value={form.year}
                    onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                    placeholder="2024"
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
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">رابط الصورة (Image URL)</label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">الملخص (Summary) *</label>
                <textarea
                  required
                  rows={3}
                  value={form.summary}
                  onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
                  placeholder="وصف مختصر للمشروع..."
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                  التفاصيل (Details — كل نقطة في سطر منفصل)
                </label>
                <textarea
                  rows={3}
                  value={form.detailsText}
                  onChange={(e) => setForm((f) => ({ ...f, detailsText: e.target.value }))}
                  placeholder="نقطة 1&#10;نقطة 2&#10;نقطة 3"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#374151]">
                  الوسوم (Tags — مفصولة بفاصلة ,)
                </label>
                <input
                  type="text"
                  value={form.tagsText}
                  onChange={(e) => setForm((f) => ({ ...f, tagsText: e.target.value }))}
                  placeholder="FIFA Quality Pro, Hybrid Turf, Turnkey"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 pt-1">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300 accent-black"
                />
                <span className="text-xs font-medium text-black">عرض كمشروع مميز (Featured Project)</span>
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
                  {editingId ? 'حفظ التعديلات' : 'إنشاء المشروع'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
