"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { dataRequestSchema } from "@/lib/validation/enquiry";
import { Button } from "@/components/ui/Button";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/70 focus:border-forest focus:outline-none";

export function DataRequestForm() {
  const [formStartedAt] = React.useState<number>(() => Date.now());
  const [requestType, setRequestType] = React.useState<"correction" | "deletion">(
    "correction"
  );
  const [requesterName, setRequesterName] = React.useState("");
  const [requesterEmail, setRequesterEmail] = React.useState("");
  const [requesterMobile, setRequesterMobile] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [privacyConsent, setPrivacyConsent] = React.useState(false);
  const [website, setWebsite] = React.useState("");

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [referenceCode, setReferenceCode] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const parsed = dataRequestSchema.safeParse({
      requestType,
      requesterName,
      requesterEmail,
      requesterMobile,
      details,
      privacyConsent,
      website,
      formStartedAt,
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/data-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => null)) as {
        error?: string;
        referenceCode?: string;
      } | null;

      if (!res.ok) {
        setServerError(
          body?.error || "Could not submit your request right now. Please try emailing us directly."
        );
        return;
      }
      setReferenceCode(body?.referenceCode ?? "Submitted");
    } catch {
      setServerError("Network error. Please try again or email campusrootconsultancy@gmail.com.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceCode) {
    return (
      <div role="status" className="card-subtle p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl font-semibold text-navy">
          Request Received
        </h2>
        <p className="mt-2 text-sm text-muted">
          Our team will verify your identity and review your {requestType} request.
        </p>
        <p className="mt-4 inline-block rounded-full border border-line bg-cream px-4 py-1.5 text-xs font-semibold text-navy">
          Reference ID: {referenceCode}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-subtle space-y-5 p-6 sm:p-8">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-navy">Request Type</legend>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            { value: "correction", label: "Correct my details" },
            { value: "deletion", label: "Delete my data" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-medium ${
                requestType === opt.value
                  ? "border-forest bg-forest-soft text-forest font-semibold"
                  : "border-line bg-white text-navy hover:bg-cream"
              }`}
            >
              <input
                type="radio"
                name="requestType"
                value={opt.value}
                checked={requestType === opt.value}
                onChange={() =>
                  setRequestType(opt.value as "correction" | "deletion")
                }
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="req-name" className="block text-sm font-semibold text-navy">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="req-name"
            type="text"
            value={requesterName}
            onChange={(e) => setRequesterName(e.target.value)}
            className={INPUT_CLASS}
          />
          {errors.requesterName ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.requesterName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="req-email" className="block text-sm font-semibold text-navy">
            Email Used on Enquiry <span className="text-red-700">*</span>
          </label>
          <input
            id="req-email"
            type="email"
            value={requesterEmail}
            onChange={(e) => setRequesterEmail(e.target.value)}
            className={INPUT_CLASS}
          />
          {errors.requesterEmail ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.requesterEmail}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="req-mobile" className="block text-sm font-semibold text-navy">
            Mobile Used on Enquiry <span className="text-red-700">*</span>
          </label>
          <input
            id="req-mobile"
            type="tel"
            maxLength={10}
            value={requesterMobile}
            onChange={(e) =>
              setRequesterMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
            className={INPUT_CLASS}
          />
          {errors.requesterMobile ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.requesterMobile}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="req-details" className="block text-sm font-semibold text-navy">
            Request Details <span className="text-red-700">*</span>
          </label>
          <textarea
            id="req-details"
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className={INPUT_CLASS}
            placeholder="Specify which details should be corrected or deleted, plus any enquiry reference ID if available."
          />
          {errors.details ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.details}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-navy">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
          />
          <span>
            I authorise Campus Root Consultancy to verify and process this request
            under the{" "}
            <Link href="/privacy-policy" className="font-semibold text-forest underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent ? (
          <p className="mt-1 text-xs font-medium text-red-700">{errors.privacyConsent}</p>
        ) : null}
      </div>

      {serverError ? (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Request"}
      </Button>
    </form>
  );
}
