'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import khaterSportsLogo from '@/assets/logos/khater-sports.png';
import Container from '@/components/atoms/Container';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { KSA_NAV_LINKS } from '@/constants/ksaData';
import { LANGUAGES } from '@/constants/site';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';
import type { SiteLang } from '@/lib/i18n';

const NAV_HEIGHT = 88;

const Chevron = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
    <path
      d="M1 1l4 4 4-4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowUpRight = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    aria-hidden="true"
    className="rtl:-scale-x-100"
  >
    <path
      d="M2 9L9 2M3.5 2H9v5.5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const linkCls =
  'relative py-1 text-[15px] text-white opacity-90 transition-opacity duration-300 after:absolute after:-bottom-0.5 after:start-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:opacity-100 hover:after:w-full';

function Dropdown({
  trigger,
  children,
  align = 'start',
  width = 'w-60',
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'start' | 'end';
  width?: string;
}) {
  return (
    <div className="group relative">
      {trigger}
      <div
        className={`invisible absolute top-full ${width} pt-5 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
          align === 'end' ? 'end-0' : 'start-0'
        }`}
      >
        <div className="rounded-xl bg-black/90 p-2 ring-1 ring-white/15 backdrop-blur-md">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function KsaNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT);
    window.scrollTo({ top, behavior: 'smooth' });
    setMobileOpen(false);
  };

  const labelForSection = (sectionId: string, fallback: string) => {
    if (sectionId === 'ksa-overview') return t.ksaNav.aboutUs;
    if (sectionId === 'ksa-athletes') return t.ksaNav.saudiVision;
    if (sectionId === 'ksa-projects') return t.ksaNav.projects;
    if (sectionId === 'ksa-contact') return t.ksaNav.contact;
    return fallback;
  };

  return (
    <header
      data-navbar
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter] duration-500 ${
        scrolled || mobileOpen ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-[88px] items-center justify-between">
        <Link
          href="/ksa"
          aria-label="Khater Sports Saudi Arabia"
          className="inline-flex shrink-0 items-center gap-2.5 text-white"
        >
          <img
            src={resolveAssetSrc(khaterSportsLogo)}
            alt=""
            className="h-8 w-auto object-contain"
          />
          <span className="text-[22px] font-semibold leading-none tracking-[-0.04em] sm:text-[26px]">
            {t.ksaNav.brand}
          </span>
          <span className="hidden rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm sm:inline-block">
            KSA
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-9 xl:flex">
          <nav className="flex items-center gap-9" aria-label="KSA primary navigation">
            {KSA_NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className={linkCls}
              >
                {labelForSection(item.sectionId, item.label)}
              </button>
            ))}
          </nav>

          <span className="h-10 w-px bg-white/40" aria-hidden="true" />

          <button
            type="button"
            onClick={() => scrollToSection('ksa-contact')}
            className="flex items-center gap-2 border border-white px-6 py-3 text-[15px] font-normal text-white transition-colors duration-300 hover:bg-white hover:text-black"
          >
            {t.ksaNav.getInTouch}
            <ArrowUpRight />
          </button>

          <Dropdown
            align="end"
            width="w-40"
            trigger={
              <button
                type="button"
                className="flex items-center gap-2 py-1 text-[15px] font-medium text-white"
                aria-label="Language"
              >
                {lang.toUpperCase()}
                <Chevron />
              </button>
            }
          >
            <ul>
              {LANGUAGES.map((l) => {
                const codeLower = l.code.toLowerCase() as SiteLang;
                return (
                  <li key={l.code}>
                    <button
                      type="button"
                      onClick={() => setLang(codeLower)}
                      className={`w-full rounded-lg px-4 py-3 text-start text-sm transition-colors hover:bg-white/10 ${
                        lang === codeLower ? 'text-white' : 'text-white/60'
                      }`}
                    >
                      {l.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Dropdown>

          <Link
            href="/"
            title={t.nav.switchRegionTitle}
            className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/85 transition hover:border-white hover:bg-white hover:text-black"
          >
            EG · KSA
          </Link>
        </div>

        {/* Burger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center text-white xl:hidden"
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M1 1L17 17M17 1L1 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
              <path
                d="M0 1H22M0 11H22"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </Container>

      {/* Mobile panel */}
      {mobileOpen && (
        <div className="max-h-[calc(100svh-88px)] overflow-y-auto border-t border-white/10 bg-black xl:hidden">
          <Container className="flex flex-col py-6">
            <p className="mb-2 mt-2 text-xs uppercase tracking-[0.28em] text-brand-charcoal">
              {t.ksaNav.mobileHeader}
            </p>
            {KSA_NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="border-b border-white/10 py-4 text-start text-xl font-light tracking-[-0.02em] text-white/80 transition-colors hover:text-white"
              >
                {labelForSection(item.sectionId, item.label)}
              </button>
            ))}

            <button
              type="button"
              onClick={() => scrollToSection('ksa-contact')}
              className="mt-8 flex items-center justify-center gap-2 border border-white py-4 text-[15px] text-white"
            >
              {t.ksaNav.getInTouch}
              <ArrowUpRight />
            </button>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {LANGUAGES.map((l) => {
                const codeLower = l.code.toLowerCase() as SiteLang;
                return (
                  <button
                    type="button"
                    key={l.code}
                    onClick={() => setLang(codeLower)}
                    className={`rounded-full border px-4 py-2 text-sm ${
                      lang === codeLower ? 'border-white text-white' : 'border-white/25 text-white/60'
                    }`}
                  >
                    {l.label}
                  </button>
                );
              })}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/85"
              >
                {t.nav.switchRegionMobile}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
