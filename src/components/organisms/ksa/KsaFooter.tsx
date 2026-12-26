import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Smartphone,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import sportsLogo from '@/assets/logos/khater-sports.png';
import KsaScrollButton from '@/components/organisms/ksa/KsaScrollButton';
import { KSA_NAV_LINKS } from '@/constants/ksaData';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

function FooterLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
      {children}
    </p>
  );
}

function ContactRow({
  icon: Icon,
  children,
  href,
}: {
  icon: LucideIcon;
  children: ReactNode;
  href?: string;
}) {
  const content = (
    <>
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition group-hover:border-white/25 group-hover:text-white">
        <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <span className="min-w-0 text-sm leading-6 text-white/75 transition group-hover:text-white">
        {children}
      </span>
      {href && (
        <ArrowUpRight
          className="ms-auto shrink-0 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 rtl:-scale-x-100 group-hover:text-white/80"
          size={15}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (!href) {
    return <div className="flex items-start gap-3">{content}</div>;
  }

  return (
    <a className="group flex items-start gap-3" href={href}>
      {content}
    </a>
  );
}

export default async function KsaFooter() {
  const year = new Date().getFullYear();
  const lang = await getServerLang();
  const t = getTranslations(lang);
  const isAr = lang === 'ar';

  const navLabelMap: Record<string, string> = {
    'ksa-about': t.ksaNav.aboutUs,
    'ksa-vision': t.ksaNav.saudiVision,
    'ksa-projects': t.ksaNav.projects,
    'ksa-contact': t.ksaNav.contact,
  };

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#101010] text-white">
      <div
        className="pointer-events-none absolute -top-36 -end-28 -z-10 h-80 w-80 rounded-full bg-sports/10 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 start-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.72fr_1.28fr_1fr] lg:gap-x-12 lg:py-[4.5rem]">
          {/* Col 1: Brand & Social */}
          <div className="max-w-sm">
            <Link
              href="/ksa"
              aria-label="Khater Sports Saudi Arabia home"
              className="group inline-flex items-center gap-3"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                <img
                  src={resolveAssetSrc(sportsLogo)}
                  alt=""
                  className="h-7 w-7 object-contain"
                />
              </span>
              <span className="text-[22px] font-medium tracking-[-0.045em] text-white">
                {isAr ? (
                  <>
                    خاطر <span className="text-white/60 transition group-hover:text-white">سبورتس</span>
                  </>
                ) : (
                  <>
                    Khater <span className="text-white/60 transition group-hover:text-white">Sports</span>
                  </>
                )}
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                KSA
              </span>
            </Link>

            <p className="mt-6 max-w-[19rem] text-sm leading-7 text-white/60">
              {t.ksaHome.footerMission}
            </p>

            <div className="mt-7">
              <FooterLabel>{t.ksaHome.footerFollow}</FooterLabel>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Khater Sports social media">
                {socialLinks.map(({ name, href, icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={name}
                    aria-label={name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-white/75 transition duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Section Navigation */}
          <div>
            <FooterLabel>{t.ksaHome.footerExplore}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.ksaHome.footerNavTitle}</h2>
            <ul className="space-y-3">
              {KSA_NAV_LINKS.map((item) => (
                <li key={item.sectionId}>
                  <KsaScrollButton
                    targetId={item.sectionId}
                    className="group flex w-full items-center gap-3 text-start text-sm text-white/65 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sports-light/70 transition group-hover:bg-sports-light" />
                    <span className="uppercase tracking-[0.08em] rtl:tracking-normal">
                      {navLabelMap[item.sectionId] ?? item.label}
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="ms-auto text-white/0 transition rtl:-scale-x-100 group-hover:text-white/70"
                      aria-hidden="true"
                    />
                  </KsaScrollButton>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: KSA Presence */}
          <div>
            <FooterLabel>{t.ksaHome.footerRegional}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.ksaHome.footerRegionalTitle}</h2>
            <div className="space-y-5">
              <ContactRow icon={MapPin}>{t.ksaHome.footerRiyadh}</ContactRow>
              <ContactRow icon={Trophy}>{t.ksaHome.footerOps}</ContactRow>
              <ContactRow icon={MapPin}>{t.ksaHome.footerCairo}</ContactRow>
            </div>
          </div>

          {/* Col 4: Contact Us */}
          <div>
            <FooterLabel>{t.ksaHome.footerGetInTouch}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.ksaHome.footerContactTitle}</h2>
            <div className="space-y-4">
              <ContactRow icon={Smartphone} href="tel:+201001204191">
                <span dir="ltr" className="inline-block">+201001204191</span>
              </ContactRow>
              <ContactRow icon={Mail} href="mailto:info@khatersports.com">
                <span dir="ltr" className="inline-block">info@khatersports.com</span>
              </ContactRow>
              <KsaScrollButton
                targetId="ksa-contact"
                className="group flex w-full items-start gap-3 text-start"
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition group-hover:border-white/25 group-hover:text-white">
                  <ArrowUpRight size={16} strokeWidth={1.6} className="rtl:-scale-x-100" aria-hidden="true" />
                </span>
                <span className="min-w-0 self-center text-sm leading-6 text-white/75 transition group-hover:text-white">
                  {t.ksaHome.footerSendInquiry}
                </span>
              </KsaScrollButton>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {t.ksaHome.footerRights}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/eg"
              className="uppercase tracking-[0.14em] text-white/60 transition hover:text-white rtl:tracking-normal"
            >
              {t.ksaHome.footerEgLink}
            </Link>
            <Link
              href="/"
              className="uppercase tracking-[0.14em] text-white/60 transition hover:text-white rtl:tracking-normal"
            >
              {t.ksaHome.footerSwitch}
            </Link>
            <KsaScrollButton className="group inline-flex items-center gap-2 uppercase tracking-[0.16em] transition hover:text-white rtl:tracking-normal">
              {t.ksaHome.footerBackTop}
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 transition group-hover:border-white/40">
                <ArrowUp size={13} aria-hidden="true" />
              </span>
            </KsaScrollButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
