import { getLogoSrc } from "@/lib/logo";
import { getPublicEnv } from "@/lib/env";
import { BUSINESS } from "@/lib/constants";
import { getPublicSiteSettings } from "@/lib/settings";
import { Header } from "@/components/layout/Header";
import { PartnerMarquee } from "@/components/layout/PartnerMarquee";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ConsentBanner } from "@/components/compliance/ConsentBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const logoSrc = getLogoSrc();
  const settings = await getPublicSiteSettings();
  const { siteUrl, gaMeasurementId } = getPublicEnv();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: BUSINESS.name,
    url: siteUrl,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneDisplay,
    description: BUSINESS.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shastripuram",
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.postalCode,
      addressCountry: "IN",
    },
    areaServed: "IN",
  };

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={organizationSchema} />
      <Header logoSrc={logoSrc} />
      <PartnerMarquee />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer
        logoSrc={logoSrc}
        refundPolicyEnabled={settings.refundPolicyEnabled}
      />
      <FloatingWhatsApp />
      <ConsentBanner gaMeasurementId={gaMeasurementId} />
    </div>
  );
}
