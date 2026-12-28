import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";

const INDIAN_MOBILE_REGEX = /^[6-9][0-9]{9}$/;

function csvEscapeCell(value) {
  const raw = value === null || value === undefined ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

const enquiryCheck = z
  .object({
    mobile: z.string().regex(INDIAN_MOBILE_REGEX),
    isMinor: z.boolean(),
    guardianName: z.string().optional(),
    guardianMobile: z.string().optional(),
    guardianConsent: z.boolean(),
    privacyConsent: z.literal(true),
  })
  .superRefine((d, ctx) => {
    if (d.isMinor) {
      if (!d.guardianName || d.guardianName.trim().length < 2) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["guardianName"], message: "Required" });
      }
      if (!d.guardianMobile || !INDIAN_MOBILE_REGEX.test(d.guardianMobile)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["guardianMobile"], message: "Invalid" });
      }
      if (!d.guardianConsent) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["guardianConsent"], message: "Required" });
      }
    }
  });

test("accepts valid Indian 10-digit mobile numbers starting with 6-9", () => {
  for (const num of ["9876543210", "8123456789", "7983582759", "6000000000"]) {
    assert.equal(INDIAN_MOBILE_REGEX.test(num), true, `Expected ${num} valid`);
  }
});

test("rejects invalid Indian mobile numbers", () => {
  for (const num of ["5123456789", "12345", "98765432109", "+919876543210", "abcdefghij"]) {
    assert.equal(INDIAN_MOBILE_REGEX.test(num), false, `Expected ${num} invalid`);
  }
});

test("rejects adult enquiry when privacy consent is unticked", () => {
  const res = enquiryCheck.safeParse({
    mobile: "7983582759",
    isMinor: false,
    guardianConsent: false,
    privacyConsent: false,
  });
  assert.equal(res.success, false);
});

test("rejects minor enquiry without guardian name, mobile, and consent", () => {
  const res = enquiryCheck.safeParse({
    mobile: "7983582759",
    isMinor: true,
    guardianName: "",
    guardianMobile: "",
    guardianConsent: false,
    privacyConsent: true,
  });
  assert.equal(res.success, false);
  assert.ok(res.error.issues.length >= 3);
});

test("accepts valid minor enquiry with guardian consent", () => {
  const res = enquiryCheck.safeParse({
    mobile: "7983582759",
    isMinor: true,
    guardianName: "Parent Name",
    guardianMobile: "9876543210",
    guardianConsent: true,
    privacyConsent: true,
  });
  assert.equal(res.success, true);
});

test("neutralizes CSV formula injection payloads", () => {
  assert.equal(csvEscapeCell("=SUM(A1:A2)"), "'=SUM(A1:A2)");
  assert.equal(csvEscapeCell("+cmd|' /C calc'!A0"), "'+cmd|' /C calc'!A0");
  assert.equal(csvEscapeCell("@evil"), "'@evil");
  assert.equal(csvEscapeCell('Hello, "World"'), '"Hello, ""World"""');
});
