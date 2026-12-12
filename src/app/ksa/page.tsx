import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Globe2,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Trophy,
} from 'lucide-react';
import khaterSportsLogo from '@/assets/logos/khater-sports.png';
import Container from '@/components/atoms/Container';
import JsonLd from '@/components/atoms/JsonLd';
import KsaHero from '@/components/organisms/ksa/KsaHero';
import { resolveAssetSrc } from '@/lib/assets';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Khater Sports Saudi Arabia (KSA) — Sports Infrastructure & Arenas',
  description:
    'Khater Sports Saudi Arabia — Approved Red Sea Global Vendor (Amaala Triple Bay), delivering turnkey FIFA stadiums, athletic tracks, courts, and Vision 2030 sports infrastructure from Riyadh.',
  path: '/ksa',
  keywords: [
    'Khater Sports Saudi Arabia',
    'Khater Sports KSA',
    'Red Sea Global Amaala Triple Bay sports contractor',
    'Riyadh sports infrastructure',
    'Vision 2030 stadiums Saudi Arabia',
  ],
});

export default function KsaHomePage() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white selection:bg-sports-light selection:text-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Gateway', path: '/' },
          { name: 'Khater Sports KSA', path: '/ksa' },
        ])}
      />

      {/* Minimal Floating KSA Top Bar */}
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/75 via-black/30 to-transparent">
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link href="/ksa" className="flex items-center gap-3">
            <img
              src={resolveAssetSrc(khaterSportsLogo)}
              alt="Khater Sports Saudi Arabia"
              className="h-9 w-auto object-contain brightness-0 invert"
            />
            <span className="hidden rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm sm:inline-block">
              KSA
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/eg"
              className="rounded-full border border-white/25 bg-black/25 px-4 py-2 text-xs font-medium text-white/85 backdrop-blur-sm transition hover:border-white hover:text-white"
            >
              Khater Group EG
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-white/90"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Switch Region
            </Link>
          </div>
        </Container>
      </header>

      {/* Clean Minimal Hero matching Egypt Hero elegance */}
      <KsaHero />

      {/* KSA Presence Overview Section (below the fold, ready for full KSA sections later) */}
      <section
        id="ksa-overview"
        aria-label="Khater Sports Saudi Arabia overview"
        className="border-t border-white/10 bg-[#050505] py-20 text-brand-white md:py-28"
      >
        <Container>
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-silver">
              Kingdom of Saudi Arabia · Regional Operations
            </p>
            <h2 className="mt-4 text-3xl font-light leading-tight tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
              Championship infrastructure for{' '}
              <span className="font-semibold text-white/75">Saudi Vision 2030.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/70 md:text-lg">
              Backed by over 40 years of specialized sports engineering heritage since 1987, Khater
              Sports delivers FIFA, World Athletics, FIBA, ITF, and WSF-certified venues across the
              Kingdom.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6">
              <Trophy className="h-5 w-5 text-sports-light" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-white/50">
                Flagship Milestone
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                Red Sea Global — Amaala Triple Bay Approved Vendor
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6">
              <MapPin className="h-5 w-5 text-sports-light" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-white/50">
                Riyadh Branch
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                Riyadh, Kingdom of Saudi Arabia
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-6">
              <Handshake className="h-5 w-5 text-sports-light" aria-hidden="true" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-white/50">
                Exclusive KSA Agency
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                Advanced Sports Technologies for Projects Co.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:info@khatersports.com"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-white/90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact KSA Desk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="tel:+201001204191"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              +20 100 120 4191
            </a>

            <Link
              href="/eg"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-white/75 transition hover:border-white/40 hover:text-white"
            >
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Explore Khater Group Egypt (5 Sectors)
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
