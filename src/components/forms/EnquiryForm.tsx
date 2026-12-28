"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, ShieldAlert } from "lucide-react";
import {
  INDIAN_STATES_AND_UTS,
  QUALIFICATIONS,
  STUDY_MODES,
} from "@/lib/constants";
import { ALL_COURSE_INTEREST_OPTIONS } from "@/lib/content";
import { enquirySchema } from "@/lib/validation/enquiry";
import { Button } from "@/components/ui/Button";

interface EnquiryFormProps {
  defaultCourse?: string;
  defaultUniversity?: string;
  defaultRequestType?: "enquiry" | "counselling" | "appointment";
  sourcePage?: string;
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/70 focus:border-forest focus:outline-none aria-[invalid=true]:border-red-600";
const LABEL_CLASS = "block text-sm font-semibold text-navy";

export function EnquiryForm({
  defaultCourse = "",
  defaultUniversity = "",
  defaultRequestType = "enquiry",
  sourcePage = "/apply",
}: EnquiryFormProps) {
  const [formStartedAt] = React.useState<number>(() => Date.now());
  const [studentName, setStudentName] = React.useState("");
  const [mobile, setMobile] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState("");
  const [city, setCity] = React.useState("");
  const [currentQualification, setCurrentQualification] = React.useState("");
  const [interestedCourse, setInterestedCourse] = React.useState(defaultCourse);
  const [preferredStudyMode, setPreferredStudyMode] = React.useState("");
  const [preferredInstitution, setPreferredInstitution] =
    React.useState(defaultUniversity);
  const [message, setMessage] = React.useState("");
  const [requestType, setRequestType] = React.useState<
    "enquiry" | "counselling" | "appointment"
  >(defaultRequestType);
  const [preferredContactWindow, setPreferredContactWindow] = React.useState("");
  const [isMinor, setIsMinor] = React.useState(false);
  const [guardianName, setGuardianName] = React.useState("");
  const [guardianMobile, setGuardianMobile] = React.useState("");
  const [guardianConsent, setGuardianConsent] = React.useState(false);
  const [privacyConsent, setPrivacyConsent] = React.useState(false);
  const [website, setWebsite] = React.useState(""); // Honeypot

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState<{
    referenceCode?: string;
    isMinor: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setErrors({});

    const payload = {
      studentName,
      mobile,
      email,
      state,
      city,
      currentQualification,
      interestedCourse,
      preferredStudyMode,
      preferredInstitution,
      message,
      requestType,
      preferredContactWindow,
      isMinor,
      guardianName: isMinor ? guardianName : "",
      guardianMobile: isMinor ? guardianMobile : "",
      guardianConsent: isMinor ? guardianConsent : false,
      privacyConsent,
      sourcePage,
      website,
      formStartedAt,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    // Record under-18 flag in browser storage so analytics never loads for minors
    if (typeof window !== "undefined" && parsed.data.isMinor) {
      try {
        window.localStorage.setItem("crc_is_minor", "true");
      } catch {
        // Ignore storage errors safely.
      }
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json().catch(() => null)) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceCode?: string;
        message?: string;
      } | null;

      if (!response.ok) {
        if (body?.fieldErrors) setErrors(body.fieldErrors);
        setServerError(
          body?.error ||
            "We could not submit your enquiry right now. Please try again or contact us on WhatsApp."
        );
        return;
      }

      setSubmitted({
        referenceCode: body?.referenceCode,
        isMinor: parsed.data.isMinor,
        message:
          body?.message ||
          "Thank you! Your enquiry has been received. Our counselling team will reach out shortly.",
      });
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please check your connection or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="card-subtle p-7 text-center sm:p-10"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="font-heading text-2xl font-semibold text-navy">
          Enquiry Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          {submitted.message}
        </p>
        {submitted.referenceCode ? (
          <p className="mt-4 inline-block rounded-full border border-line bg-cream px-4 py-1.5 text-xs font-semibold text-navy">
            Reference ID: {submitted.referenceCode}
          </p>
        ) : null}
        {submitted.isMinor ? (
          <div className="mx-auto mt-5 max-w-md rounded-xl border border-gold/50 bg-gold-soft p-4 text-left text-xs leading-relaxed text-navy">
            <strong>Parental consent to be verified:</strong> Because the student is
            under 18, our team will verify parent or guardian consent before
            proceeding with counselling follow-ups.
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-subtle space-y-6 p-6 sm:p-8"
      aria-label="Student enquiry form"
    >
      {/* Honeypot — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Request type */}
      <fieldset>
        <legend className={LABEL_CLASS}>How can we help you?</legend>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            { value: "enquiry", label: "Course Enquiry" },
            { value: "counselling", label: "Free Counselling" },
            { value: "appointment", label: "Appointment Request" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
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
                  setRequestType(
                    opt.value as "enquiry" | "counselling" | "appointment"
                  )
                }
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Student Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="studentName" className={LABEL_CLASS}>
            Student Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="studentName"
            type="text"
            required
            autoComplete="name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            aria-invalid={Boolean(errors.studentName)}
            className={INPUT_CLASS}
            placeholder="Enter full name"
          />
          {errors.studentName ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.studentName}</p>
          ) : null}
        </div>

        {/* Mobile */}
        <div>
          <label htmlFor="mobile" className={LABEL_CLASS}>
            Mobile Number (India) <span className="text-red-700">*</span>
          </label>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            required
            autoComplete="tel-national"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
            aria-invalid={Boolean(errors.mobile)}
            className={INPUT_CLASS}
            placeholder="10-digit mobile number"
          />
          {errors.mobile ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.mobile}</p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={LABEL_CLASS}>
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={INPUT_CLASS}
            placeholder="name@example.com"
          />
          {errors.email ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
          ) : null}
        </div>

        {/* State */}
        <div>
          <label htmlFor="state" className={LABEL_CLASS}>
            State / UT <span className="text-red-700">*</span>
          </label>
          <select
            id="state"
            required
            value={state}
            onChange={(e) => setState(e.target.value)}
            aria-invalid={Boolean(errors.state)}
            className={INPUT_CLASS}
          >
            <option value="">Select state or UT</option>
            {INDIAN_STATES_AND_UTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.state ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.state}</p>
          ) : null}
        </div>

        {/* City */}
        <div>
          <label htmlFor="city" className={LABEL_CLASS}>
            City <span className="text-red-700">*</span>
          </label>
          <input
            id="city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-invalid={Boolean(errors.city)}
            className={INPUT_CLASS}
            placeholder="e.g. Agra"
          />
          {errors.city ? (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.city}</p>
          ) : null}
        </div>

        {/* Qualification */}
        <div>
          <label htmlFor="currentQualification" className={LABEL_CLASS}>
            Current Qualification <span className="text-red-700">*</span>
          </label>
          <select
            id="currentQualification"
            required
            value={currentQualification}
            onChange={(e) => setCurrentQualification(e.target.value)}
            aria-invalid={Boolean(errors.currentQualification)}
            className={INPUT_CLASS}
          >
            <option value="">Select qualification</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
          {errors.currentQualification ? (
            <p className="mt-1 text-xs font-medium text-red-700">
              {errors.currentQualification}
            </p>
          ) : null}
        </div>

        {/* Interested Course */}
        <div>
          <label htmlFor="interestedCourse" className={LABEL_CLASS}>
            Interested Course <span className="text-red-700">*</span>
          </label>
          <select
            id="interestedCourse"
            required
            value={interestedCourse}
            onChange={(e) => setInterestedCourse(e.target.value)}
            aria-invalid={Boolean(errors.interestedCourse)}
            className={INPUT_CLASS}
          >
            <option value="">Select course</option>
            {ALL_COURSE_INTEREST_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            {defaultCourse &&
            !(ALL_COURSE_INTEREST_OPTIONS as readonly string[]).includes(
              defaultCourse
            ) ? (
              <option value={defaultCourse}>{defaultCourse}</option>
            ) : null}
          </select>
          {errors.interestedCourse ? (
            <p className="mt-1 text-xs font-medium text-red-700">
              {errors.interestedCourse}
            </p>
          ) : null}
        </div>

        {/* Preferred Study Mode */}
        <div>
          <label htmlFor="preferredStudyMode" className={LABEL_CLASS}>
            Preferred Study Mode <span className="text-red-700">*</span>
          </label>
          <select
            id="preferredStudyMode"
            required
            value={preferredStudyMode}
            onChange={(e) => setPreferredStudyMode(e.target.value)}
            aria-invalid={Boolean(errors.preferredStudyMode)}
            className={INPUT_CLASS}
          >
            <option value="">Select study mode</option>
            {STUDY_MODES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          {errors.preferredStudyMode ? (
            <p className="mt-1 text-xs font-medium text-red-700">
              {errors.preferredStudyMode}
            </p>
          ) : null}
        </div>

        {/* Preferred University (Optional) */}
        <div>
          <label htmlFor="preferredInstitution" className={LABEL_CLASS}>
            Preferred University / College{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id="preferredInstitution"
            type="text"
            value={preferredInstitution}
            onChange={(e) => setPreferredInstitution(e.target.value)}
            className={INPUT_CLASS}
            placeholder="If you have one in mind"
          />
        </div>

        {requestType === "appointment" ? (
          <div className="sm:col-span-2">
            <label htmlFor="preferredContactWindow" className={LABEL_CLASS}>
              Preferred Mode &amp; Time Window{" "}
              <span className="text-xs font-normal text-muted">(optional)</span>
            </label>
            <input
              id="preferredContactWindow"
              type="text"
              value={preferredContactWindow}
              onChange={(e) => setPreferredContactWindow(e.target.value)}
              className={INPUT_CLASS}
              placeholder="e.g. Online call, weekday evenings after 5 PM"
            />
          </div>
        ) : null}

        {/* Message (Optional) */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className={LABEL_CLASS}>
            Message{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={INPUT_CLASS}
            placeholder="Share any specific questions about courses, eligibility, or counselling..."
          />
        </div>
      </div>

      {/* Under-18 Parental Consent Section */}
      <div className="rounded-2xl border border-line bg-cream/60 p-5 space-y-4">
        <fieldset>
          <legend className="text-sm font-semibold text-navy">
            Is the student under 18 years of age?
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-navy">
              <input
                type="radio"
                name="isMinor"
                checked={!isMinor}
                onChange={() => setIsMinor(false)}
                className="h-4 w-4 accent-forest"
              />
              No (18 or older)
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-navy">
              <input
                type="radio"
                name="isMinor"
                checked={isMinor}
                onChange={() => setIsMinor(true)}
                className="h-4 w-4 accent-forest"
              />
              Yes (under 18)
            </label>
          </div>
        </fieldset>

        {isMinor ? (
          <div className="space-y-4 border-t border-line pt-4">
            <div className="flex items-start gap-2.5 rounded-xl bg-gold-soft/80 p-3 text-xs leading-relaxed text-navy">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                For students under 18, parent or guardian details and consent are
                required. Your enquiry will be marked{" "}
                <strong>&ldquo;Parental consent to be verified&rdquo;</strong> until
                our team confirms consent with your guardian.
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="guardianName" className={LABEL_CLASS}>
                  Parent / Guardian Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="guardianName"
                  type="text"
                  required={isMinor}
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  aria-invalid={Boolean(errors.guardianName)}
                  className={INPUT_CLASS}
                  placeholder="Full name"
                />
                {errors.guardianName ? (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {errors.guardianName}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="guardianMobile" className={LABEL_CLASS}>
                  Parent / Guardian Mobile <span className="text-red-700">*</span>
                </label>
                <input
                  id="guardianMobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required={isMinor}
                  value={guardianMobile}
                  onChange={(e) =>
                    setGuardianMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  aria-invalid={Boolean(errors.guardianMobile)}
                  className={INPUT_CLASS}
                  placeholder="10-digit mobile number"
                />
                {errors.guardianMobile ? (
                  <p className="mt-1 text-xs font-medium text-red-700">
                    {errors.guardianMobile}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-sm text-navy">
                <input
                  type="checkbox"
                  checked={guardianConsent}
                  onChange={(e) => setGuardianConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
                />
                <span>
                  I confirm that I am the parent/legal guardian (or submitting with
                  their direct permission) and consent to Campus Root Consultancy
                  contacting us regarding this student&apos;s education enquiry.{" "}
                  <span className="text-red-700">*</span>
                </span>
              </label>
              {errors.guardianConsent ? (
                <p className="mt-1 text-xs font-medium text-red-700">
                  {errors.guardianConsent}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      {/* Privacy Consent Checkbox (unticked by default) */}
      <div>
        <label className="flex items-start gap-2.5 text-sm text-navy">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
          />
          <span>
            I consent to Campus Root Consultancy storing and using the details
            submitted above to respond to my enquiry, in accordance with the{" "}
            <Link
              href="/privacy-policy"
              target="_blank"
              className="font-semibold text-forest underline underline-offset-2 hover:text-forest-dark"
            >
              Privacy Policy
            </Link>
            . <span className="text-red-700">*</span>
          </span>
        </label>
        {errors.privacyConsent ? (
          <p className="mt-1 text-xs font-medium text-red-700">
            {errors.privacyConsent}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="gold" size="lg" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Enquiry"}
        </Button>
        <p className="text-xs text-muted">
          No spam. Guidance only — no guaranteed admission promises.
        </p>
      </div>
    </form>
  );
}
