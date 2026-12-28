/**
 * RLS Isolation Verification Test for Campus Root Consultancy.
 *
 * Verifies against a live Supabase project that:
 *  1. Counsellor A CAN read their own assigned lead.
 *  2. Counsellor A receives 0 rows when trying to read Counsellor B's lead.
 *  3. Counsellor A CANNOT update Counsellor B's lead.
 *  4. Counsellor A CANNOT read data_requests (Admin-only).
 *  5. Anon CANNOT read ANY leads.
 *
 * Required environment variables:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY
 *   SUPABASE_SERVICE_ROLE_KEY
 *   TEST_COUNSELLOR_A_EMAIL / TEST_COUNSELLOR_A_PASSWORD
 *   TEST_COUNSELLOR_B_EMAIL / TEST_COUNSELLOR_B_PASSWORD
 */
import assert from "node:assert/strict";
import { createClient } from "@supabase/supabase-js";

const required = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "TEST_COUNSELLOR_A_EMAIL",
  "TEST_COUNSELLOR_A_PASSWORD",
  "TEST_COUNSELLOR_B_EMAIL",
  "TEST_COUNSELLOR_B_PASSWORD",
];

const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(
    `SKIPPED: Missing environment variables for live RLS test: ${missing.join(", ")}`
  );
  console.error("Set them in .env.local and re-run `npm run test:rls`.");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const admin = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const anon = createClient(url, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const clientA = createClient(url, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const clientB = createClient(url, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

let leadAId = null;
let leadBId = null;

try {
  const { data: authA, error: errA } = await clientA.auth.signInWithPassword({
    email: process.env.TEST_COUNSELLOR_A_EMAIL,
    password: process.env.TEST_COUNSELLOR_A_PASSWORD,
  });
  if (errA) throw errA;

  const { data: authB, error: errB } = await clientB.auth.signInWithPassword({
    email: process.env.TEST_COUNSELLOR_B_EMAIL,
    password: process.env.TEST_COUNSELLOR_B_PASSWORD,
  });
  if (errB) throw errB;

  const now = new Date().toISOString();
  const baseLead = {
    mobile: "9876543210",
    email: "rls-test@example.invalid",
    state: "Uttar Pradesh",
    city: "Agra",
    current_qualification: "Class 12",
    interested_course: "BBA",
    preferred_study_mode: "Regular",
    privacy_consent: true,
    privacy_consent_at: now,
    source_page: "/test",
    request_type: "enquiry",
  };

  const { data: la, error: insA } = await admin
    .from("leads")
    .insert({ ...baseLead, reference_code: "", student_name: "RLS Test A", assigned_to: authA.user.id })
    .select("id")
    .single();
  if (insA) throw insA;
  leadAId = la.id;

  const { data: lb, error: insB } = await admin
    .from("leads")
    .insert({ ...baseLead, reference_code: "", student_name: "RLS Test B", assigned_to: authB.user.id })
    .select("id")
    .single();
  if (insB) throw insB;
  leadBId = lb.id;

  // 1. Anon reads 0 leads
  const anonRes = await anon.from("leads").select("id").in("id", [leadAId, leadBId]);
  assert.equal((anonRes.data ?? []).length, 0, "Anon MUST read 0 leads");

  // 2. Counsellor A CAN read own lead
  const ownRes = await clientA.from("leads").select("id").eq("id", leadAId);
  assert.equal((ownRes.data ?? []).length, 1, "Counsellor A should read own lead");

  // 3. Counsellor A CANNOT read Counsellor B's lead
  const crossRes = await clientA.from("leads").select("id").eq("id", leadBId);
  assert.equal((crossRes.data ?? []).length, 0, "Counsellor A MUST receive 0 rows for Counsellor B's lead");

  // 4. Counsellor A CANNOT update Counsellor B's lead
  const updRes = await clientA
    .from("leads")
    .update({ status: "contacted" })
    .eq("id", leadBId)
    .select("id");
  assert.equal((updRes.data ?? []).length, 0, "Counsellor A MUST NOT update Counsellor B's lead");

  // 5. Counsellor A CANNOT reassign own lead
  const reassignRes = await clientA
    .from("leads")
    .update({ assigned_to: authB.user.id })
    .eq("id", leadAId);
  assert.ok(reassignRes.error, "Counsellor A MUST be blocked from reassigning leads");

  // 6. Counsellor A CANNOT read admin-only data_requests
  const drRes = await clientA.from("data_requests").select("id");
  assert.equal((drRes.data ?? []).length, 0, "Counsellor A MUST read 0 data_requests");

  console.log("PASS: All RLS isolation assertions succeeded.");
} finally {
  if (leadAId) await admin.from("leads").delete().eq("id", leadAId);
  if (leadBId) await admin.from("leads").delete().eq("id", leadBId);
}
