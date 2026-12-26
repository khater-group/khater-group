'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { localizeClientProfile } from '@/constants/clientsTranslations';
import { ArrowUpRight, MapPin, X } from 'lucide-react';
import { resolveAssetSrc } from '@/lib/assets';
import type {
  ClientDivisionKey,
  ClientProfile,
  ClientProjectItem,
} from '@/types/clients';

interface ClientsModalContextValue {
  openClient: (client: ClientProfile) => void;
}

const ClientsModalContext = createContext<ClientsModalContextValue | null>(null);

const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const C = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
const WAVE = (y: number) => `M10 ${y}Q25 ${y - 7} 40 ${y}T70 ${y}T100 ${y}`;

/**
 * Exact division palette (c1/c2) and vector icon paths from About Section (NetworkHeroClient).
 */
const DIVISION_BRANDS: Record<
  ClientDivisionKey,
  {
    en: string;
    c1: string;
    c2: string;
    paths: string[];
  }
> = {
  tech: {
    en: 'TECH',
    c1: '#352A75',
    c2: '#6481BD',
    paths: [
      R(14, 8, 92, 46),
      'M60 54V68',
      'M38 68H82',
      'M28 20H46V31H28V42H46',
      'M66 20V42',
      'M76 24H92',
      'M76 38H92',
    ],
  },
  sports: {
    en: 'SPORTS',
    c1: '#A11D21',
    c2: '#DE1F26',
    paths: [
      R(8, 10, 104, 60),
      'M60 10V70',
      C(60, 40, 12),
      R(8, 27, 18, 26),
      R(94, 27, 18, 26),
    ],
  },
  play: {
    en: 'PLAY',
    c1: '#90268F',
    c2: '#DF72E8',
    paths: [
      'M60 8L112 70H8Z',
      'M60 8L34 70',
      'M60 8V70',
      'M60 8L86 70',
      'M41.5 30H78.5',
      'M25 50H95',
    ],
  },
  scapes: {
    en: 'SCAPES',
    c1: '#024A3F',
    c2: '#8DC85B',
    paths: [
      'M6 68H114',
      'M6 68Q30 40 54 54T100 46Q108 46 114 54',
      'M114 54V68',
      C(30, 26, 12),
      'M30 38V50',
      C(88, 38, 8),
      'M88 46V55',
    ],
  },
  aquatics: {
    en: 'AQUATICS',
    c1: '#0083BD',
    c2: '#14C1E2',
    paths: [
      R(8, 12, 104, 50),
      'M8 25H112',
      'M8 37H112',
      'M8 49H112',
      'M20 12V62',
      WAVE(72),
    ],
  },
};

function AboutDivisionEmblem({
  division,
  svgRef,
}: {
  division: ClientDivisionKey;
  svgRef: RefObject<SVGSVGElement | null>;
}) {
  const brand = DIVISION_BRANDS[division];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 120 80"
      fill="none"
      aria-hidden="true"
      className="h-16 w-24 transition-transform duration-500 group-hover:scale-105 sm:h-20 sm:w-[120px]"
      style={{ color: brand.c2 }}
    >
      {brand.paths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          pathLength={1}
          className="kn-card-ln"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

function NoPhotoVisual({
  project,
  svgRef,
}: {
  project: ClientProjectItem;
  svgRef: RefObject<SVGSVGElement | null>;
}) {
  const brand = DIVISION_BRANDS[project.division];

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0c0c0c] select-none"
      style={{
        boxShadow: `inset 0 0 0 1px ${brand.c2}33`,
      }}
    >
      {/* Ambient radial glow matching About section tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${brand.c2}38 0%, ${brand.c1}24 38%, transparent 72%)`,
        }}
      />

      {/* Subtle technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Exact sector icon from Home -> About */}
      <div className="relative z-10 flex flex-col items-center">
        <AboutDivisionEmblem division={project.division} svgRef={svgRef} />
        <span className="mt-1.5 font-mono text-[10px] font-semibold tracking-[0.22em] text-white/75 uppercase">
          {brand.en} · {project.year}
        </span>
      </div>
    </div>
  );
}

const AR_DIVISION_LABELS: Record<ClientDivisionKey, string> = {
  sports: 'خاطر سبورتس',
  play: 'خاطر بلاي',
  scapes: 'خاطر سكيبس',
  tech: 'خاطر تيك',
  aquatics: 'خاطر أكواتيكس',
};

const AR_SECTORS: Record<string, string> = {
  'Sports Club': 'نادي رياضي',
  'Real Estate Developer': 'مطور عقاري',
  'Hospitality & Resort': 'فنادق ومنتجعات',
  'University & School': 'جامعات ومدارس',
  'Government & Federation': 'جهات واتحادات رياضية',
  'Corporate & Community': 'مؤسسات ومجتمعات عمرانية',
};

function ProjectCard({
  project,
  imageBroken,
  onImageError,
  isAr,
}: {
  project: ClientProjectItem;
  imageBroken: boolean;
  onImageError: () => void;
  isAr: boolean;
}) {
  const brand = DIVISION_BRANDS[project.division];
  const showPhoto = Boolean(project.image) && !imageBroken;
  const svgRef = useRef<SVGSVGElement | null>(null);

  const handleMouseEnter = () => {
    const svg = svgRef.current;
    if (!svg) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    svg.querySelectorAll('.kn-card-ln').forEach((pathEl) => {
      pathEl.getAnimations?.().forEach((anim) => {
        if (!(anim instanceof window.CSSAnimation)) anim.cancel();
      });
      pathEl.animate?.([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 900,
        easing: 'ease-out',
      });
    });
  };

  return (
    <article
      onMouseEnter={handleMouseEnter}
      className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 border-b-[3px] border-b-[#050505] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(0,0,0,0.09)]"
    >
      {/* Visual Area: Photo or About-Section Division Emblem */}
      <div className="relative h-36 w-full overflow-hidden bg-[#0c0c0c] sm:h-40">
        {showPhoto && project.image ? (
          <>
            <img
              src={resolveAssetSrc(project.image)}
              alt={project.title}
              onError={onImageError}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
            />
            <span className="absolute end-3 bottom-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-white/85 uppercase">
              {project.year}
            </span>
          </>
        ) : (
          <NoPhotoVisual project={project} svgRef={svgRef} />
        )}

        <span
          className="absolute top-2.5 start-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md rtl:tracking-normal"
          style={{
            backgroundColor: `${brand.c1}dd`,
            border: `1px solid ${brand.c2}99`,
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: brand.c2 }}
          />
          {isAr ? AR_DIVISION_LABELS[project.division] : project.divisionLabel}
        </span>
      </div>

      {/* Compact Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h4 className="line-clamp-2 font-heading text-[15px] font-bold leading-snug text-black">
            {project.title}
          </h4>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600">
            {project.scope}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-black/8 pt-2.5 text-[11px] font-medium text-neutral-500">
          <span className="inline-flex min-w-0 items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#050505]" />
            <span className="truncate">{project.location}</span>
          </span>
          <span className="shrink-0 truncate font-mono text-[10px] text-neutral-400">
            {project.highlights[0]}
          </span>
        </div>
      </div>
    </article>
  );
}

function ClientProjectsModal({
  client: rawClient,
  onClose,
}: {
  client: ClientProfile;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const client = localizeClientProfile(rawClient, lang);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const count = client.projects.length;
  const gridColsClass =
    count <= 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const modalMaxWidthClass = count <= 2 ? 'max-w-4xl' : 'max-w-6xl';
  const bodyScrollClass =
    count > 3 ? 'min-h-0 flex-1 overflow-y-auto' : 'overflow-y-auto lg:overflow-visible';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <style>{`
        .kn-card-ln{stroke-dasharray:1;stroke-dashoffset:1;animation:kn-card-draw 1.1s ease-out forwards}
        @keyframes kn-card-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        @media (prefers-reduced-motion:reduce){.kn-card-ln{animation:none;stroke-dashoffset:0}}
      `}</style>
      <div
        className={`relative flex max-h-[94vh] w-full ${modalMaxWidthClass} flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#fafafa] shadow-[0_32px_90px_rgba(0,0,0,0.42)]`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header */}
        <div className="flex items-center justify-between gap-4 border-b border-black/10 bg-white px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-black/10 bg-white p-1 shadow-sm sm:h-12 sm:w-12">
              <img
                src={resolveAssetSrc(client.logo)}
                alt={client.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-neutral-500 uppercase rtl:tracking-normal">
                  {isAr ? AR_SECTORS[client.sector] ?? client.sector : client.sector}
                </span>
                <span className="text-neutral-300">·</span>
                <span className="font-mono text-[11px] font-semibold text-black">
                  {count} {isAr ? 'مشاريع منفذة' : 'Delivered Projects'}
                </span>
              </div>
              <h3
                id="client-modal-title"
                className="font-heading text-base font-extrabold tracking-tight text-black sm:text-lg"
              >
                {client.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close client portfolio dialog"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white text-neutral-600 transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cards Row/Grid (fits without desktop scroll when <= 3 projects) */}
        <div className={`p-4 sm:p-5 ${bodyScrollClass}`}>
          <div className={`grid gap-4 ${gridColsClass}`}>
            {client.projects.map((project, idx) => {
              const itemKey = `${project.id}-${idx}`;
              return (
                <ProjectCard
                  key={itemKey}
                  project={project}
                  isAr={isAr}
                  imageBroken={Boolean(brokenImages[itemKey])}
                  onImageError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [itemKey]: true,
                    }))
                  }
                />
              );
            })}
          </div>
        </div>

        {/* Compact Footer Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-white px-5 py-3 sm:px-6">
          <p className="line-clamp-1 text-xs text-neutral-500">
            {client.summary}
          </p>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-transform hover:-translate-y-0.5"
          >
            {isAr ? 'استفسر عن مشاريع مماثلة' : 'Inquire About Similar Work'}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ClientsModalProvider({ children }: { children: ReactNode }) {
  const [selectedClient, setSelectedClient] = useState<ClientProfile | null>(null);

  const openClient = useCallback((client: ClientProfile) => {
    setSelectedClient(client);
  }, []);

  const closeClient = useCallback(() => {
    setSelectedClient(null);
  }, []);

  return (
    <ClientsModalContext.Provider value={{ openClient }}>
      {children}
      {selectedClient ? (
        <ClientProjectsModal
          key={selectedClient.id}
          client={selectedClient}
          onClose={closeClient}
        />
      ) : null}
    </ClientsModalContext.Provider>
  );
}

export function ClientTileTrigger({
  client,
  hidden = false,
  children,
}: {
  client: ClientProfile;
  hidden?: boolean;
  children: ReactNode;
}) {
  const ctx = useContext(ClientsModalContext);

  return (
    <button
      type="button"
      tabIndex={hidden ? -1 : 0}
      aria-label={hidden ? undefined : `View delivered projects for ${client.name}`}
      onClick={() => ctx?.openClient(client)}
      className="group/tile relative block cursor-pointer text-left focus:outline-none focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 grid h-5 w-5 scale-75 place-items-center rounded-full bg-black text-white opacity-0 shadow-sm transition-all duration-300 group-hover/tile:scale-100 group-hover/tile:opacity-100"
      >
        <ArrowUpRight className="h-3 w-3" />
      </span>
    </button>
  );
}
