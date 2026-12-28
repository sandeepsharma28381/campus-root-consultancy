import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft)",
  description:
    "Draft Terms and Conditions for using the Campus Root Consultancy website and enquiry services.",
};

export default function TermsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal Policy"
        title="Terms & Conditions"
        badge="Draft – requires legal review"
        description="Draft terms governing use of this website. Legal review is required before publishing as a final binding agreement."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="space-y-6 p-7 sm:p-10 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              1. Scope of Website
            </h2>
            <p className="mt-2 text-muted">
              This website provides general information about education guidance and
              admission support offered by {BUSINESS.name}. Information on courses,
              processes, and verified institutions is provided for guidance only and
              must always be cross-checked against the respective institution&apos;s
              official website or brochure.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              2. No Guarantees
            </h2>
            <p className="mt-2 text-muted">
              Using this website or speaking with our counsellors does not guarantee
              admission, seat allotment, scholarships, fee waivers, visas, or
              employment outcomes.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              3. Accuracy of Submitted Details
            </h2>
            <p className="mt-2 text-muted">
              Users agree to submit accurate and lawful contact details. For students
              under 18, submissions must include genuine parent or guardian details
              and permission.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              4. External Links
            </h2>
            <p className="mt-2 text-muted">
              Where official institution websites or government portals are linked,
              Campus Root Consultancy does not control or assume responsibility for
              external website content, availability, or policy changes.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              5. Contact
            </h2>
            <p className="mt-2 text-muted">
              Questions regarding these draft terms may be sent to {BUSINESS.email}.
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
