import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  Printer,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

import brandMark from '@/assets/logos/khater-groups.png';
import sportsLogo from '@/assets/logos/khater-sports.png';
import aquaticsLogo from '@/assets/logos/khater-aquatics.png';
import techLogo from '@/assets/logos/khater-tech.png';
import scapesLogo from '@/assets/logos/khater-scapes.png';
import playLogo from '@/assets/logos/khater-play.png';
import { getTranslations } from '@/constants/translations';
import { resolveAssetSrc } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';

const services = [
  { name: 'Sports', logo: sportsLogo },
  { name: 'Aquatics', logo: aquaticsLogo },
  { name: 'Tech', logo: techLogo },
  { name: 'Scapes', logo: scapesLogo },
  { name: 'Play', logo: playLogo },
];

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

function SocialLinks() {
  return (
    <div className="mt-7 flex flex-wrap gap-2" aria-label="Khater Group social media">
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

export default async function Footer() {
  const year = new Date().getFullYear();
  const lang = await getServerLang();
  const t = getTranslations(lang);
  const isAr = lang === 'ar';

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#101010] text-white">
      <div className="pointer-events-none absolute -end-28 -top-36 -z-10 h-80 w-80 rounded-full bg-sports/10 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 start-0 -z-10 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.72fr_1.28fr_1fr] lg:gap-x-12 lg:py-[4.5rem]">
          <div className="max-w-sm">
            <Link href="/eg" aria-label="Khater Group Egypt home" className="group inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                <img src={resolveAssetSrc(brandMark)} alt="" className="h-7 w-7 object-contain" />
              </span>
              <span className="text-[22px] font-medium tracking-[-0.045em] text-white">
                {isAr ? (
                  <>
                    مجموعة <span className="text-white/60 transition group-hover:text-white">خاطر</span>
                  </>
                ) : (
                  <>
                    Khater <span className="text-white/60 transition group-hover:text-white">Group</span>
                  </>
                )}
              </span>
            </Link>

            <p className="mt-6 max-w-[19rem] text-sm leading-7 text-white/60">
              {t.footer.mission}
            </p>

            <div className="mt-7">
              <FooterLabel>{t.footer.follow}</FooterLabel>
              <SocialLinks />
            </div>
          </div>

          <div>
            <FooterLabel>{t.footer.explore}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.footer.servicesTitle}</h2>
            <ul className="space-y-3">
              {services.map(({ name, logo }) => {
                const key = name.toLowerCase() as keyof typeof t.nav.divisions;
                return (
                  <li key={name}>
                    <Link
                      href={`/businesses/${name.toLowerCase()}`}
                      className="group flex items-center gap-3 text-sm text-white/65 transition hover:text-white"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/90">
                        <img src={resolveAssetSrc(logo)} alt="" className="h-4 w-4 object-contain" />
                      </span>
                      <span className="uppercase tracking-[0.08em] rtl:tracking-normal">
                        {t.nav.divisions[key] ?? name}
                      </span>
                      <ArrowUpRight
                        size={13}
                        className="ms-auto text-white/0 transition rtl:-scale-x-100 group-hover:text-white/70"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <FooterLabel>{t.footer.visit}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.footer.helpTitle}</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/65">
                  <Clock3 size={16} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45">
                    {t.footer.workingHoursLabel}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-white/75">{t.footer.workingHours}</p>
                </div>
              </div>

              <ContactRow icon={MapPin}>
                {t.footer.cairoAddr}
              </ContactRow>
              <ContactRow icon={MapPin}>
                {t.footer.riyadhAddr}
              </ContactRow>
            </div>
          </div>

          <div>
            <FooterLabel>{t.footer.getInTouch}</FooterLabel>
            <h2 className="mb-5 text-lg font-medium tracking-tight">{t.footer.contactUs}</h2>
            <div className="space-y-4">
              <ContactRow icon={Smartphone} href="tel:+201001204191">
                <span dir="ltr" className="inline-block">+201001204191</span>
              </ContactRow>
              <ContactRow icon={Phone} href="tel:022346120">
                <span dir="ltr" className="inline-block">02-2346120/1/2/3</span>
              </ContactRow>
              <ContactRow icon={Printer}>
                <span dir="ltr" className="inline-block">02-2346126</span>
              </ContactRow>
              <ContactRow icon={Mail} href="mailto:info@khatersports.com">
                <span dir="ltr" className="inline-block">info@khatersports.com</span>
              </ContactRow>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {t.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/ksa" className="uppercase tracking-[0.14em] text-white/60 transition hover:text-white rtl:tracking-normal">
              {t.footer.ksaLink}
            </Link>
            <Link href="/" className="uppercase tracking-[0.14em] text-white/60 transition hover:text-white rtl:tracking-normal">
              {t.footer.switchCountry}
            </Link>
            <a href="#top" className="group inline-flex items-center gap-2 uppercase tracking-[0.16em] transition hover:text-white rtl:tracking-normal">
              {t.footer.backTop}
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 transition group-hover:border-white/40">
                <ArrowUp size={13} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
