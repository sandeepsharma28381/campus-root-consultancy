import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataRequestForm } from "@/components/forms/DataRequestForm";

export const metadata: Metadata = {
  title: "Data Correction or Deletion Request",
  description:
    "Request correction or deletion of personal information submitted to Campus Root Consultancy.",
};

export default function DataRequestPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Your Privacy Rights"
        title="Request Data Correction or Deletion"
        description="Use this form to ask Campus Root Consultancy to correct inaccurate contact details or delete personal data associated with your previous enquiry."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Data Correction / Deletion" },
        ]}
      />

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <DataRequestForm />
      </section>
    </div>
  );
}
