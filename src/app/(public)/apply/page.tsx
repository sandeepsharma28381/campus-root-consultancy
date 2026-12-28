import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Apply Now — Student Enquiry & Counselling",
  description:
    "Submit your student enquiry or request free online or offline counselling with Campus Root Consultancy.",
};

interface ApplyPageProps {
  searchParams: Promise<{
    course?: string;
    university?: string;
    type?: string;
  }>;
}

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const params = await searchParams;
  const defaultType =
    params.type === "counselling" || params.type === "appointment"
      ? params.type
      : "enquiry";

  return (
    <div>
      <PageHeader
        eyebrow="Apply Now"
        title="Start your admission guidance enquiry"
        description="Share only the details needed for our team to understand your academic background and reach out. For students under 18, parent or guardian details and consent are required."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Apply Now" }]}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <EnquiryForm
              defaultCourse={params.course || ""}
              defaultUniversity={params.university || ""}
              defaultRequestType={defaultType}
              sourcePage="/apply"
            />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <Card className="space-y-4 p-6">
              <h2 className="font-heading text-lg font-semibold text-navy">
                Direct Contact
              </h2>
              <div className="flex items-start gap-3 text-sm">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-navy hover:text-forest"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    WhatsApp
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy hover:text-forest"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="break-words [overflow-wrap:anywhere] text-[13px] font-semibold text-navy hover:text-forest"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Office
                  </p>
                  <p className="font-semibold text-navy">{BUSINESS.address}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-gold-soft/50 p-6">
              <h3 className="font-heading text-base font-semibold text-navy">
                Our Commitment
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy/90">
                We provide guidance and documentation support only. We never promise
                guaranteed admissions, scholarships, or jobs, and final decisions
                always rest with the respective institutions.
              </p>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}
