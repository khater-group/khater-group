import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Container from '@/components/atoms/Container';
import { InViewReveal } from '@/components/atoms/GsapReveal';
import KsaContactForm from '@/components/organisms/ksa/KsaContactForm';
import { CONTACT_OFFICES } from '@/constants/contactData';
import { getTranslations } from '@/constants/translations';
import { getServerLang } from '@/lib/i18n-server';

export default async function KsaContact() {
  const lang = await getServerLang();
  const t = getTranslations(lang);
  const riyadhOffice =
    CONTACT_OFFICES.find((office) => office.id === 'riyadh-branch') ?? CONTACT_OFFICES[1];

  return (
    <section
      id="ksa-contact"
      aria-labelledby="ksa-contact-title"
      className="relative flex flex-col justify-center overflow-hidden border-t border-black/10 bg-white py-12 text-brand-black lg:h-[100svh] lg:py-8"
    >
      <Container className="relative z-10 flex h-full flex-col justify-center">
        {/* Server-rendered Header */}
        <div className="border-b border-black/10 pb-5">
          <InViewReveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
              <span className="h-px w-10 bg-sports-light" aria-hidden="true" />
              {t.ksaHome.contactEyebrow}
            </p>
            <h2
              id="ksa-contact-title"
              className="mt-2.5 text-3xl font-light leading-[1.06] tracking-[-0.04em] text-brand-black rtl:tracking-normal sm:text-4xl lg:text-5xl"
            >
              {t.ksaHome.contactTitleLead}{' '}
              <span className="font-medium text-black/55">{t.ksaHome.contactTitleAccent}</span>
            </h2>
          </InViewReveal>
        </div>

        {/* Form + Riyadh Map Split */}
        <div className="mt-6 grid min-h-0 grid-cols-1 items-stretch gap-6 lg:mt-7 lg:flex-1 lg:grid-cols-12 lg:gap-8">
          {/* Left: Client Form Island */}
          <div className="min-h-0 lg:col-span-6">
            <KsaContactForm />
          </div>

          {/* Right: Server-rendered Riyadh Map & Direct Office Card */}
          <div className="group relative flex min-h-[380px] flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA] shadow-[0_18px_45px_-22px_rgba(0,0,0,0.12)] lg:col-span-6 lg:min-h-0">
            {/* Map Top Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-black/10 bg-white px-5 py-3 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-brand-black">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {riyadhOffice.title}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">
                Riyadh · KSA
              </span>
            </div>

            {/* Embedded Riyadh Map */}
            <div className="relative min-h-0 flex-1 bg-[#E5E3DF]">
              <iframe
                title={`Map of ${riyadhOffice.title}`}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  riyadhOffice.embedQuery
                )}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                className="h-full min-h-[320px] w-full border-0 contrast-[1.03] lg:min-h-0"
              />

              {/* Floating Direct Contact Card */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-black/10 bg-white/95 p-4 text-brand-black shadow-lg backdrop-blur-md sm:end-auto sm:max-w-sm">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sports-light rtl:tracking-normal">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {riyadhOffice.address}
                </p>

                <div className="mt-3 grid gap-1.5 border-t border-black/10 pt-2.5 text-xs">
                  <a
                    href={`tel:${riyadhOffice.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-black/80 transition hover:text-black"
                  >
                    <Phone className="h-3.5 w-3.5 text-black/50" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">{riyadhOffice.phonePrimary}</span>
                  </a>
                  <a
                    href={`mailto:${riyadhOffice.email}`}
                    className="inline-flex items-center gap-2 text-black/80 transition hover:text-black"
                  >
                    <Mail className="h-3.5 w-3.5 text-black/50" aria-hidden="true" />
                    <span dir="ltr">{riyadhOffice.email}</span>
                  </a>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-black/10 pt-2.5 text-[11px]">
                  <span className="font-medium text-emerald-600">{t.ksaHome.mapAppointments}</span>
                  <a
                    href={riyadhOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brand-black transition hover:text-sports-light"
                  >
                    {t.ksaHome.mapOpen}
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
