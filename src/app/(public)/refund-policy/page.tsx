import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUSINESS } from "@/lib/constants";
import { getPublicSiteSettings } from "@/lib/settings";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy (Draft)",
};

export default async function RefundPolicyPage() {
  const settings = await getPublicSiteSettings();
  if (!settings.refundPolicyEnabled) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Legal Policy"
        title="Refund & Cancellation Policy"
        badge="Draft – requires legal review"
        description="Draft placeholder policy — disabled by default until reviewed and enabled by an Admin."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Refund & Cancellation Policy" },
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="space-y-4 p-7 sm:p-10 text-sm leading-relaxed text-muted">
          <p>
            This policy draft requires final service fee terms and legal review
            before being displayed publicly.
          </p>
          <p>
            Please note that tuition fees, application fees, or deposits paid
            directly to educational institutions are governed strictly by the
            respective institution&apos;s official refund policy.
          </p>
          <p>
            For questions, contact {BUSINESS.email} or {BUSINESS.phoneDisplay}.
          </p>
        </Card>
      </div>
    </div>
  );
}
