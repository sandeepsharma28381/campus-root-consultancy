import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Disclaimer (Draft)",
  description:
    "Important disclaimer clarifying Campus Root Consultancy's independent guidance role and institutional admission authority.",
};

export default function DisclaimerPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal Policy"
        title="Disclaimer"
        badge="Draft – requires legal review"
        description="Clarification of the role and limits of guidance offered by Campus Root Consultancy."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="space-y-6 p-7 sm:p-10 text-sm leading-relaxed text-ink">
          <div className="rounded-xl border border-gold/50 bg-gold-soft/70 p-5 text-navy font-medium">
            {BUSINESS.name} provides education guidance and admission support only.
            Final admission, eligibility, fee, and scholarship decisions rest solely
            with the respective universities, colleges, and awarding institutions.
          </div>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              No Guaranteed Outcomes or Official Tie-ups
            </h2>
            <p className="mt-2 text-muted">
              We do not claim guaranteed admissions, guaranteed scholarships, or
              guaranteed employment. Unless explicitly stated with written
              verification, we do not represent ourselves as an official admission
              office, government body, or exclusive partner of any university or
              college.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              Verification of Institutional Facts
            </h2>
            <p className="mt-2 text-muted">
              Students and parents are strongly advised to independently verify
              accreditation, regulatory approvals, fee structures, refund terms, and
              application deadlines directly on official institutional and
              government websites before making payments or decisions.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              Contact
            </h2>
            <p className="mt-2 text-muted">
              If you notice any inaccuracy on our website, please notify us at{" "}
              {BUSINESS.email} or call {BUSINESS.phoneDisplay}.
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
