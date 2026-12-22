import type { Metadata } from 'next';
import contactBanner from '@/assets/banners/contact.jpg';
import JsonLd from '@/components/atoms/JsonLd';
import PageBanner from '@/components/molecules/PageBanner';
import ContactFaq from '@/components/organisms/contact/ContactFaq';
import ContactFormSection from '@/components/organisms/contact/ContactFormSection';
import ContactLocations from '@/components/organisms/contact/ContactLocations';
import { CONTACT_FAQS } from '@/constants/contactData';
import { getPageCopy } from '@/constants/pagesTranslations';
import { getServerLang } from '@/lib/i18n-server';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Contact Khater Group in Cairo or Riyadh to discuss RFPs, turnkey sports stadiums, playgrounds, landscape masterplans, arena electronics, or Olympic swimming pools.',
  path: '/contact',
  keywords: [
    'Contact Khater Group',
    'Khater Group Cairo Nasr City',
    'Khater Group Riyadh',
    'RFP sports infrastructure Egypt',
  ],
});

export default async function ContactPage() {
  const lang = await getServerLang();
  const c = getPageCopy(lang).contactPage;

  return (
    <div className="min-h-screen bg-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/eg' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <JsonLd data={faqJsonLd(CONTACT_FAQS)} />

      <PageBanner
        image={contactBanner}
        eyebrow="Get in Touch"
        title={c.bannerTitle}
        description={c.bannerDesc}
        breadcrumbs={[{ label: 'Home', to: '/eg' }, { label: 'Contact' }]}
        height="md"
        grayscale={false}
      />

      <ContactFormSection />
      <ContactLocations />
      <ContactFaq />
    </div>
  );
}
