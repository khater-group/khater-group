'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KSA_PROJECTS } from '@/constants/ksaData';
import { getTranslations } from '@/constants/translations';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { resolveAssetSrc } from '@/lib/assets';
import type { KsaProjectItem } from '@/types/ksa';

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, '0');
const NAV_FALLBACK = 80;

function getNavOffset(): number {
  if (typeof document === 'undefined') return NAV_FALLBACK;
  const candidates = document.querySelectorAll<HTMLElement>('header, [data-navbar]');
  for (const el of Array.from(candidates)) {
    const pos = window.getComputedStyle(el).position;
    if (pos === 'fixed' || pos === 'sticky') {
      const bottom = el.getBoundingClientRect().bottom;
      return Math.min(Math.max(Math.round(bottom), 0), 160);
    }
  }
  return NAV_FALLBACK;
}

function Lightbox({
  project,
  index,
  setIndex,
  onClose,
}: {
  project: KsaProjectItem;
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const images = [...(project.cover ? [project.cover] : []), ...project.gallery];
  const total = images.length;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dirRef = useRef<'next' | 'prev'>('next');
  const touchX = useRef<number | null>(null);
  const [top, setTop] = useState<number>(getNavOffset);

  const go = useCallback(
    (d: number) => {
      dirRef.current = d > 0 ? 'next' : 'prev';
      setIndex((index + d + total) % total);
    },
    [index, total, setIndex]
  );

  const jump = useCallback(
    (i: number) => {
      dirRef.current = i >= index ? 'next' : 'prev';
      setIndex(i);
    },
    [index, setIndex]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Home') jump(0);
      else if (e.key === 'End') jump(total - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, jump, onClose, total]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onResize = () => setTop(getNavOffset());
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    thumbRefs.current[index]?.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: 'smooth',
    });
  }, [index]);

  useEffect(() => {
    [index + 1, index - 1].forEach((n) => {
      const i = (n + total) % total;
      const img = new Image();
      img.src = resolveAssetSrc(images[i]);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} gallery`}
      className="ksa-proj-fade fixed inset-0 z-[45] bg-black/95 text-white"
      onClick={onClose}
    >
      <div className="flex h-full flex-col" style={{ paddingTop: top }}>
        <div
          className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex min-w-0 items-center gap-4">
            {project.logo && (
              <img
                src={resolveAssetSrc(project.logo)}
                alt={`${project.name} logo`}
                className="h-7 w-auto max-w-[110px] object-contain brightness-0 invert sm:h-8 sm:max-w-[120px]"
              />
            )}
            <span className="truncate text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              {project.name}
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="text-xs font-medium tracking-[0.2em] text-white/70 tabular-nums">
              {pad(index + 1)} / {pad(total)}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-xl leading-none transition-colors hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-sports-light"
            >
              &times;
            </button>
          </div>
        </div>

        <div
          className="mx-4 h-px bg-white/15 sm:mx-8"
          aria-hidden="true"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="h-full bg-sports-light transition-[width] duration-500 ease-out"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>

        <div
          className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-20 sm:py-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            key={index}
            src={resolveAssetSrc(images[index])}
            alt={`${project.name} — image ${index + 1} of ${total}`}
            draggable={false}
            onClick={(e) => e.stopPropagation()}
            className={`${
              dirRef.current === 'next' ? 'ksa-proj-slide-next' : 'ksa-proj-slide-prev'
            } max-h-full max-w-full select-none object-contain`}
          />
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-lg backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-sports-light sm:left-5 sm:h-12 sm:w-12"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next image"
                className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/50 text-lg backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-sports-light sm:right-5 sm:h-12 sm:w-12"
              >
                &rarr;
              </button>
            </>
          )}
        </div>

        <div
          className="flex shrink-0 justify-start gap-2 overflow-x-auto px-4 pb-4 pt-1 sm:justify-center sm:px-8 sm:pb-5"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, i) => (
            <button
              key={i}
              ref={(el) => {
                thumbRefs.current[i] = el;
              }}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`relative h-12 w-16 shrink-0 overflow-hidden outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-sports-light sm:h-14 sm:w-20 ${
                i === index ? 'opacity-100 ring-2 ring-white' : 'opacity-45 hover:opacity-80'
              }`}
            >
              <img src={resolveAssetSrc(img)} alt={`${project.name} thumbnail ${i + 1} of ${total}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function KsaProjectsStage({
  projects,
}: {
  projects?: KsaProjectItem[];
}) {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const t = getTranslations(lang);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<{ project: number; index: number } | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const items = projects && projects.length > 0 ? projects : KSA_PROJECTS;
  const total = items.length;
  const activeGrow = Math.max(6, total);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(stage, {
        y: 56,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: stage, start: 'top 88%', once: true },
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      <div
        ref={stageRef}
        className="mt-8 flex h-[550px] flex-col gap-2 sm:h-[600px] lg:mt-12 lg:h-[580px] lg:flex-row"
      >
        {items.map((p, i) => {
          const on = i === active;
          const thumbs = p.gallery.slice(0, 4);
          const extra = p.gallery.length - thumbs.length;
          const isContracted = p.status === 'contracted';
          const showGalleryBtn = !isContracted && Boolean(p.cover || p.gallery.length > 0);
          const displayName = (isAr && p.nameAr) || p.name;
          const displayCategory = (isAr && p.categoryAr) || p.category;
          const displayLocation = (isAr && p.locationAr) || p.location;
          const displayDesc = (isAr && p.descriptionAr) || p.description;
          const displayStatus =
            (isAr && p.statusLabelAr) ||
            p.statusLabel ||
            (isAr ? 'مرحلة العقود والتنفيذ' : 'Contracted · Under Construction');

          return (
            <article
              key={p.id}
              aria-label={displayName}
              className="ksa-proj-panel group relative min-h-[60px] basis-0 overflow-hidden bg-neutral-900 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.77,0,.18,1)] lg:min-h-0 lg:min-w-[88px]"
              style={{ flexGrow: on ? activeGrow : 1 }}
            >
              {p.cover ? (
                <img
                  src={resolveAssetSrc(p.cover)}
                  alt={[displayName, displayCategory, displayLocation].filter(Boolean).join(' — ')}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`ksa-proj-img absolute inset-0 h-full w-full object-cover transition-transform ease-out ${
                    on ? 'scale-[1.07] duration-[14000ms]' : 'scale-100 duration-700'
                  }`}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0d0d0f]"
                >
                  <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:32px_32px]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(222,31,38,0.18),transparent_60%)]" />
                  <svg
                    viewBox="0 0 400 240"
                    className="absolute inset-0 h-full w-full stroke-white/[0.08] p-8"
                    fill="none"
                    strokeWidth="1.2"
                  >
                    <rect x="30" y="30" width="340" height="180" rx="4" />
                    <line x1="200" y1="30" x2="200" y2="210" />
                    <rect x="75" y="55" width="250" height="130" />
                    <line x1="75" y1="120" x2="325" y2="120" />
                  </svg>
                </div>
              )}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-black transition-opacity duration-700 ${
                  on ? 'opacity-0' : 'opacity-60 group-hover:opacity-40'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40"
              />

              {!on && (
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${displayName}`}
                  className="absolute inset-0 z-20 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sports-light"
                />
              )}

              {!on && (
                <div className="ksa-proj-in pointer-events-none absolute inset-0 z-10 flex flex-row items-center justify-between gap-4 px-5 text-white lg:flex-col lg:px-0 lg:py-8">
                  <span className="text-xs font-medium tracking-[0.2em] text-white/60 tabular-nums">
                    {pad(i + 1)}
                  </span>
                  <span className="truncate text-sm font-light uppercase tracking-[0.3em] text-white/85 rtl:tracking-normal lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    {displayName}
                  </span>
                  {p.logo ? (
                    <img
                      src={resolveAssetSrc(p.logo)}
                      alt={`${displayName} logo`}
                      className="h-6 w-auto max-w-[64px] object-contain opacity-80 brightness-0 invert lg:h-7"
                    />
                  ) : (
                    <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-white/85">
                      TMG
                    </span>
                  )}
                </div>
              )}

              {on && (
                <div className="ksa-proj-in absolute inset-0 z-10 flex flex-col justify-between p-5 text-white sm:p-7 lg:min-w-[560px] lg:p-10">
                  <div className="flex items-start justify-between gap-6">
                    {p.logo ? (
                      <img
                        src={resolveAssetSrc(p.logo)}
                        alt={`${displayName} logo`}
                        className="h-9 w-auto max-w-[160px] object-contain brightness-0 invert sm:h-12 sm:max-w-[220px] lg:h-14"
                      />
                    ) : (
                      <span className="text-lg font-bold tracking-[0.18em] text-white sm:text-xl">
                        {displayName}
                      </span>
                    )}

                    <span className="text-xs font-medium tracking-[0.2em] text-white/70 tabular-nums">
                      {pad(i + 1)} / {pad(total)}
                    </span>
                  </div>

                  <div>
                    {isContracted && (
                      <div className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 rtl:tracking-normal">
                        <span className="h-4 w-[2px] shrink-0 bg-sports-light" aria-hidden="true" />
                        <span>{displayStatus}</span>
                      </div>
                    )}
                    {(displayCategory || displayLocation) && (
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
                        {[displayCategory, displayLocation].filter(Boolean).join('  ·  ')}
                      </p>
                    )}
                    <h3 className="mt-2 text-3xl font-light leading-[1.05] tracking-[-0.03em] rtl:tracking-normal sm:text-4xl lg:text-5xl">
                      {displayName}
                    </h3>
                    {displayDesc && (
                      <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-white/75 md:text-base">
                        {displayDesc}
                      </p>
                    )}

                    {p.disciplines && p.disciplines.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {p.disciplines.map((d) => (
                          <span
                            key={d.en}
                            className="rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm"
                          >
                            {isAr ? d.ar : d.en}
                          </span>
                        ))}
                      </div>
                    )}

                    {showGalleryBtn && (
                      <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
                        <button
                          type="button"
                          onClick={() => setLightbox({ project: i, index: 0 })}
                          className="group/btn inline-flex items-center gap-3 rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-sports-light rtl:tracking-normal"
                        >
                          {t.ksaHome.projectsGalleryCta}
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1 rtl:rotate-180 rtl:group-hover/btn:-translate-x-1"
                          >
                            &rarr;
                          </span>
                        </button>

                        {thumbs.length > 0 && (
                          <div className="hidden items-center gap-2 sm:flex">
                            {thumbs.map((t, ti) => (
                              <button
                                key={ti}
                                type="button"
                                onClick={() => setLightbox({ project: i, index: ti + 1 })}
                                aria-label={`Open image ${ti + 2} of ${displayName}`}
                                className="relative h-11 w-14 overflow-hidden opacity-70 outline-none ring-1 ring-white/20 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-sports-light"
                              >
                                <img
                                  src={resolveAssetSrc(t)}
                                  alt={`${displayName}${displayCategory ? ` ${displayCategory}` : ''} photo ${ti + 2}`}
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                />
                              </button>
                            ))}
                            {extra > 0 && (
                              <button
                                type="button"
                                onClick={() => setLightbox({ project: i, index: thumbs.length + 1 })}
                                aria-label={`${extra} more images`}
                                className="flex h-11 w-11 items-center justify-center text-xs font-medium tracking-wider text-white/70 tabular-nums outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-sports-light"
                              >
                                +{extra}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {lightbox && (
        <Lightbox
          project={items[lightbox.project]}
          index={lightbox.index}
          setIndex={(i) => setLightbox((l) => (l ? { ...l, index: i } : l))}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
