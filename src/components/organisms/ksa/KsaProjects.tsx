import { InViewReveal } from '@/components/atoms/GsapReveal';
import JsonLd from '@/components/atoms/JsonLd';
import KsaProjectsStage from '@/components/organisms/ksa/KsaProjectsStage';
import { getTranslations } from '@/constants/translations';
import { getServerLang } from '@/lib/i18n-server';
import { getPublicKsaProjects } from '@/lib/ksa-projects-db';
import { SITE_URL } from '@/lib/seo';

const pad = (n: number) => String(n).padStart(2, '0');

export default async function KsaProjects() {
  const [projects, lang] = await Promise.all([
    getPublicKsaProjects(),
    getServerLang(),
  ]);
  const total = projects.length;
  const t = getTranslations(lang);

  const ksaProjectsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Khater Sports Saudi Arabia Projects',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.name,
        url: `${SITE_URL}/ksa#ksa-projects`,
        about: project.category ?? 'Sports Infrastructure',
        locationCreated: {
          '@type': 'Place',
          name: project.location ?? 'Saudi Arabia',
        },
        ...(project.description ? { description: project.description } : {}),
      },
    })),
  };

  return (
    <section
      id="ksa-projects"
      aria-labelledby="ksa-projects-title"
      className="relative overflow-hidden bg-white text-brand-black"
    >
      <JsonLd data={ksaProjectsJsonLd} />
      <style>{`
        @keyframes ksa-proj-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes ksa-proj-fadein { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ksa-proj-slide-next { from { opacity: 0; transform: translateX(48px); } to { opacity: 1; transform: none; } }
        @keyframes ksa-proj-slide-prev { from { opacity: 0; transform: translateX(-48px); } to { opacity: 1; transform: none; } }
        .ksa-proj-in { animation: ksa-proj-in .7s .45s cubic-bezier(.2,.7,.2,1) both; }
        .ksa-proj-fade { animation: ksa-proj-fadein .4s ease both; }
        .ksa-proj-slide-next { animation: ksa-proj-slide-next .45s cubic-bezier(.2,.7,.2,1) both; }
        .ksa-proj-slide-prev { animation: ksa-proj-slide-prev .45s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .ksa-proj-in, .ksa-proj-fade, .ksa-proj-slide-next, .ksa-proj-slide-prev { animation: none !important; }
          .ksa-proj-panel, .ksa-proj-img { transition: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Server-rendered Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <InViewReveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
              <span className="h-px w-10 bg-sports-light" aria-hidden="true" />
              {t.ksaHome.projectsEyebrow}
            </p>
            <h2
              id="ksa-projects-title"
              className="mt-3 text-3xl font-light leading-[1.06] tracking-[-0.04em] rtl:tracking-normal sm:text-4xl lg:text-5xl xl:text-[3.5rem]"
            >
              {t.ksaHome.projectsTitleLead}{' '}
              <span className="font-medium text-black/55">{t.ksaHome.projectsTitleAccent}</span>
            </h2>
          </InViewReveal>

          <InViewReveal delay={150} className="flex items-end gap-4">
            <span className="text-4xl font-light leading-none tracking-tight text-brand-black tabular-nums sm:text-5xl">
              {pad(total)}
            </span>
            <span className="pb-0.5 text-xs font-semibold uppercase tracking-[0.22em] text-black/50 rtl:tracking-normal">
              {t.ksaHome.projectsCountTop}
              <br />
              {t.ksaHome.projectsCountBottom}
            </span>
          </InViewReveal>
        </div>

        {/* Client Island: Expandable Showcase Panels & Lightbox */}
        <KsaProjectsStage projects={projects} />

        {/* Server-rendered semantic directory for full crawler indexing */}
        <ul className="sr-only" aria-label="Khater Sports Saudi Arabia projects index">
          {projects.map((p) => (
            <li key={p.id}>
              <h3>{p.name}</h3>
              {p.category && <span>{p.category}</span>}
              {p.location && <span> — {p.location}</span>}
              {p.description && <p>{p.description}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
