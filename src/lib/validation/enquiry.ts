import { z } from "zod";

export const INDIAN_MOBILE_REGEX = /^[6-9][0-9]{9}$/;

export const enquirySchema = z
  .object({
    studentName: z
      .string()
      .trim()
      .min(2, "Please enter the student's full name.")
      .max(120, "Name is too long."),
    mobile: z
      .string()
      .trim()
      .regex(
        INDIAN_MOBILE_REGEX,
        "Please enter a valid 10-digit Indian mobile number starting with 6–9."
      ),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(160, "Email address is too long."),
    state: z.string().trim().min(2, "Please select a state or UT."),
    city: z
      .string()
      .trim()
      .min(2, "Please enter your city.")
      .max(100, "City name is too long."),
    currentQualification: z
      .string()
      .trim()
      .min(2, "Please select your current qualification."),
    interestedCourse: z
      .string()
      .trim()
      .min(1, "Please select an interested course."),
    preferredStudyMode: z
      .string()
      .trim()
      .min(1, "Please select a preferred study mode."),
    preferredInstitution: z
      .string()
      .trim()
      .max(160, "University name is too long.")
      .optional()
      .or(z.literal("")),
    message: z
      .string()
      .trim()
      .max(1000, "Message must be under 1,000 characters.")
      .optional()
      .or(z.literal("")),
    requestType: z
      .enum(["enquiry", "counselling", "appointment"])
      .default("enquiry"),
    preferredContactWindow: z
      .string()
      .trim()
      .max(100)
      .optional()
      .or(z.literal("")),
    isMinor: z.boolean().default(false),
    guardianName: z.string().trim().max(120).optional().or(z.literal("")),
    guardianMobile: z.string().trim().optional().or(z.literal("")),
    guardianConsent: z.boolean().default(false),
    privacyConsent: z.literal(true, {
      errorMap: () => ({
        message: "Please read and accept the Privacy Policy to continue.",
      }),
    }),
    sourcePage: z.string().trim().max(120).optional().default("/apply"),
    // Spam protection fields
    website: z.string().optional().default(""),
    formStartedAt: z.number().int().positive().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.isMinor) {
      if (!data.guardianName || data.guardianName.trim().length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianName"],
          message: "Please enter a parent or guardian's full name.",
        });
      }
      if (
        !data.guardianMobile ||
        !INDIAN_MOBILE_REGEX.test(data.guardianMobile.trim())
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianMobile"],
          message:
            "Please enter a valid 10-digit Indian mobile number for the parent or guardian.",
        });
      }
      if (!data.guardianConsent) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["guardianConsent"],
          message:
            "Parent or guardian consent is required for students under 18.",
        });
      }
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const dataRequestSchema = z.object({
  requestType: z.enum(["correction", "deletion"]),
  requesterName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120),
  requesterEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  requesterMobile: z
    .string()
    .trim()
    .regex(
      INDIAN_MOBILE_REGEX,
      "Please enter a valid 10-digit Indian mobile number."
    ),
  details: z
    .string()
    .trim()
    .min(10, "Please describe the correction or deletion request briefly.")
    .max(1500),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm we may process this request under our Privacy Policy.",
    }),
  }),
  website: z.string().optional().default(""),
  formStartedAt: z.number().int().positive().optional(),
});

export type DataRequestInput = z.infer<typeof dataRequestSchema>;
