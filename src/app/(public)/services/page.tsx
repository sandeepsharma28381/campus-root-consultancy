import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CORE_SERVICES } from "@/lib/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { EnquiryCtaBanner } from "@/components/sections/EnquiryCtaBanner";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Admission guidance, career counselling, university and course selection, documentation assistance, scholarship information, and online or distance education guidance.",
};

export default function ServicesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Services"
        title="Practical guidance at every step of your academic decision"
        description="Available online across India and offline in Agra, Uttar Pradesh. We provide independent guidance—final admission and scholarship decisions always rest with the respective institutions and awarding bodies."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((service) => (
            <Card key={service.slug} className="flex flex-col p-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-soft text-forest">
                <ServiceIcon name={service.icon} />
              </div>
              <h2 className="font-heading text-xl font-semibold text-navy">
                {service.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {service.summary}
              </p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-navy/90">
                {service.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <EnquiryCtaBanner
        title="Not sure which service fits your stage?"
        description="Tell us your current qualification and preferred course, and we will help you map out the next logical step."
      />
    </div>
  );
}
