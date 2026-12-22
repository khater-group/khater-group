'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { getTranslations } from '@/constants/translations';

const COUNTRY_CODES = [
  { code: '+966', label: 'SA +966' },
  { code: '+20', label: 'EG +20' },
  { code: '+971', label: 'AE +971' },
  { code: '+974', label: 'QA +974' },
  { code: '+965', label: 'KW +965' },
];

export default function KsaContactForm() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const isAr = lang === 'ar';
  const [countryCode, setCountryCode] = useState('+966');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    city: 'Riyadh',
    message: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    window.setTimeout(() => {
      const code = `KSA-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(code);
      setIsSubmitting(false);
    }, 550);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: '',
      organization: '',
      email: '',
      phone: '',
      city: 'Riyadh',
      message: '',
    });
  };

  if (submittedRef) {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border border-black/10 border-t-2 border-t-sports-light bg-[#FAFAFA] p-6 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.12)] sm:p-7">
        <div className="py-6 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-sports-light rtl:tracking-normal">
            {t.ksaHome.contactSuccessLabel} · {submittedRef}
          </p>
          <h3 className="mt-2 text-2xl font-light tracking-tight text-brand-black sm:text-3xl">
            {t.ksaHome.contactThankYou}{' '}
            <span className="font-medium">{formData.fullName || (isAr ? 'شريكنا' : 'Partner')}</span>.
          </h3>
          <p className="mx-auto mt-2.5 max-w-md text-sm font-light leading-relaxed text-black/65">
            {isAr ? (
              <>
                قام مكتبنا الهندسي في الرياض بتسجيل استفسارك لمدينة{' '}
                <strong className="font-medium text-brand-black">
                  {formData.city || 'المملكة العربية السعودية'}
                </strong>{' '}
                وسيتواصل معك فريقنا قريباً.
              </>
            ) : (
              <>
                Our Riyadh engineering desk has logged your inquiry for{' '}
                <strong className="font-medium text-brand-black">
                  {formData.city || 'Saudi Arabia'}
                </strong>{' '}
                and will respond shortly.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-black transition hover:border-black hover:bg-black hover:text-white rtl:tracking-normal"
          >
            {t.ksaHome.contactAnother}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col justify-between rounded-2xl border border-black/10 border-t-2 border-t-sports-light bg-[#FAFAFA] p-5 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.12)] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-black/10 pb-3">
          <h3 className="text-lg font-medium tracking-tight text-brand-black sm:text-xl">
            {t.ksaHome.contactFormTitle}
          </h3>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45 rtl:tracking-normal">
            {t.ksaHome.contactDesk}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="ksa-fullName" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactFullName} <span className="text-sports-light">*</span>
            </label>
            <input
              id="ksa-fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder={isAr ? 'مثال: عبد الله الراشد' : 'e.g. Abdullah Al-Rashid'}
              className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ksa-organization" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactOrg} <span className="text-sports-light">*</span>
            </label>
            <input
              id="ksa-organization"
              name="organization"
              type="text"
              required
              value={formData.organization}
              onChange={handleChange}
              placeholder={isAr ? 'مثال: شركة البحر الأحمر / نادي رياضي' : 'e.g. Red Sea Global / Club'}
              className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ksa-email" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactEmail} <span className="text-sports-light">*</span>
            </label>
            <input
              id="ksa-email"
              name="email"
              type="email"
              required
              dir="ltr"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.sa"
              className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none rtl:text-end"
            />
          </div>

          <div>
            <label htmlFor="ksa-phone" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactPhone} <span className="text-sports-light">*</span>
            </label>
            <div dir="ltr" className="mt-1 flex gap-2">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="rounded-xl border border-black/15 bg-white px-2.5 py-2.5 text-xs font-medium text-brand-black focus:border-sports-light focus:outline-none"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                id="ksa-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="5X XXX XXXX"
                className="min-w-0 flex-1 rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="ksa-city" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactCity}
            </label>
            <input
              id="ksa-city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              placeholder={isAr ? 'الرياض، البحر الأحمر، جدة، نيوم، الدمام...' : 'Riyadh, Red Sea, Jeddah, NEOM, Dammam...'}
              className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="ksa-message" className="block text-xs font-medium text-black/75">
              {t.ksaHome.contactMessage} <span className="text-sports-light">*</span>
            </label>
            <textarea
              id="ksa-message"
              name="message"
              rows={3}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder={
                isAr
                  ? 'اذكر المساحة، الاعتمادات المطلوبة، أو الجدول الزمني للمشروع...'
                  : 'Share dimensions, target federation standards, or RFP timeline...'
              }
              className="mt-1 w-full resize-none rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-sm font-light text-brand-black placeholder:text-black/35 focus:border-sports-light focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-4">
        <p className="text-xs font-light text-black/55">
          {t.ksaHome.contactNote}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-brand-black px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-sports-light disabled:opacity-60 rtl:tracking-normal"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {isSubmitting ? t.ksaHome.contactSending : t.ksaHome.contactSubmit}
        </button>
      </div>
    </form>
  );
}
