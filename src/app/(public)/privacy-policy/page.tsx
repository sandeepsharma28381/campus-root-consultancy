import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description:
    "Draft Privacy Policy for Campus Root Consultancy detailing data collection, under-18 parental consent, analytics consent, and correction or deletion requests.",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal Policy"
        title="Privacy Policy"
        badge="Draft – requires legal review"
        description="This policy draft explains how Campus Root Consultancy handles personal information collected through this website. It must be reviewed by a qualified legal advisor before commercial launch."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="space-y-6 p-7 sm:p-10 text-sm leading-relaxed text-ink">
          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              1. Information We Collect
            </h2>
            <p className="mt-2 text-muted">
              We collect only the information voluntarily submitted through our
              enquiry and contact forms: student full name, Indian mobile number,
              email address, state and city, current qualification, interested
              course, preferred study mode, optional preferred university, optional
              message, and consent timestamp. If the student is under 18, we also
              collect parent or guardian name, mobile number, and guardian consent.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              2. How We Use Information
            </h2>
            <p className="mt-2 text-muted">
              Information is used solely to respond to education enquiries, provide
              requested counselling, maintain internal follow-up notes, and send
              administrative notifications to{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="font-semibold text-forest underline"
              >
                {BUSINESS.email}
              </a>
              . We do not sell student or parent contact details.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              3. Students Under 18 Years of Age
            </h2>
            <p className="mt-2 text-muted">
              Enquiries marked as under 18 require parent or guardian details and
              consent, and are flagged internally as &ldquo;Parental consent to be
              verified&rdquo; before counselling proceeds. Analytics scripts are
              suppressed for visitors who indicate they are under 18.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              4. Cookies &amp; Analytics
            </h2>
            <p className="mt-2 text-muted">
              Optional analytics (such as Google Analytics 4) load only after your
              explicit consent and are never loaded for users who identify as under
              18. You may update or withdraw consent at any time.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              5. Your Rights (Correction &amp; Deletion)
            </h2>
            <p className="mt-2 text-muted">
              You may request access, correction, or deletion of personal data you
              have submitted using our{" "}
              <Link
                href="/data-request"
                className="font-semibold text-forest underline"
              >
                Data Correction / Deletion Request form
              </Link>{" "}
              or by emailing {BUSINESS.email}.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-navy">
              6. Contact
            </h2>
            <p className="mt-2 text-muted">
              {BUSINESS.name}, {BUSINESS.address}
              <br />
              Email: {BUSINESS.email} | Phone: {BUSINESS.phoneDisplay}
            </p>
          </section>
        </Card>
      </div>
    </div>
  );
}
