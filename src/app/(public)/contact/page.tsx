import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Clock } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/constants";
import { getPublicSiteSettings } from "@/lib/settings";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Appointment Request",
  description:
    "Contact Campus Root Consultancy in Shastripuram, Agra or request online counselling anywhere in India via phone, WhatsApp, email, or form.",
};

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();

  return (
    <div>
      <PageHeader
        eyebrow="Contact Us"
        title="Reach Campus Root Consultancy"
        description="Connect via WhatsApp, phone, email, or submit an appointment or enquiry request below. Online and offline counselling available across India."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      >
        <div className="flex flex-wrap gap-3">
          <LinkButton href={getWhatsAppUrl()} variant="primary" external>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </LinkButton>
          <LinkButton href={BUSINESS.phoneHref} variant="outline">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {BUSINESS.phoneDisplay}
          </LinkButton>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-6">
            <Phone className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-sm font-semibold uppercase tracking-wider text-muted">
              Phone
            </h2>
            <a
              href={BUSINESS.phoneHref}
              className="mt-1.5 block text-base font-semibold text-navy hover:text-forest"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </Card>

          <Card className="p-6">
            <MessageCircle className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-sm font-semibold uppercase tracking-wider text-muted">
              WhatsApp
            </h2>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 block text-base font-semibold text-navy hover:text-forest"
            >
              +91 7983582759
            </a>
          </Card>

          <Card className="p-6">
            <Mail className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-sm font-semibold uppercase tracking-wider text-muted">
              Email
            </h2>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="mt-1.5 block break-words [overflow-wrap:anywhere] text-[13px] font-semibold text-navy hover:text-forest"
            >
              {BUSINESS.email}
            </a>
          </Card>

          <Card className="p-6">
            <MapPin className="h-5 w-5 text-forest" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-sm font-semibold uppercase tracking-wider text-muted">
              Office Address
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-navy">
              {BUSINESS.address}
            </p>
          </Card>
        </div>

        {settings.officeHours ? (
          <div className="mt-5 flex items-center gap-2 text-sm text-muted">
            <Clock className="h-4 w-4 text-forest" aria-hidden="true" />
            <span>Counselling hours: {settings.officeHours}</span>
          </div>
        ) : null}

        {/* Appointment Request & Enquiry Form */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-heading text-2xl font-semibold text-navy">
              Request an appointment or send an enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Choose &ldquo;Appointment Request&rdquo; to indicate your preferred
              online or offline counselling window. Our team will confirm a suitable
              time manually via phone, WhatsApp, or email.
            </p>
            <div className="mt-6 rounded-2xl border border-dashed border-line bg-white p-6 text-center">
              <MapPin className="mx-auto h-6 w-6 text-forest" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-navy">
                Shastripuram, Agra – 282007
              </p>
              <p className="mt-1 text-xs text-muted">
                Map embed placeholder — add confirmed pin URL after launch (tracked
                in CONTENT_TODO.md).
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm
              defaultRequestType="appointment"
              sourcePage="/contact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
