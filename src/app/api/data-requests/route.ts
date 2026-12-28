import crypto from "crypto";
import { NextResponse } from "next/server";
import { dataRequestSchema } from "@/lib/validation/enquiry";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = dataRequestSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check all required fields." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ referenceCode: "DR-RECEIVED" }, { status: 201 });
  }

  const ip = getClientIp(request);
  const allowed = await checkRateLimit(`data-req:${ip}`, 5, 3600);
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many requests recently. Please try again later." },
      { status: 429 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      {
        error:
          "Database is not configured yet. Please email campusrootconsultancy@gmail.com with your request.",
      },
      { status: 503 }
    );
  }

  const referenceCode = `DR-${new Date().getFullYear()}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  const { error } = await admin.from("data_requests").insert({
    reference_code: referenceCode,
    request_type: data.requestType,
    requester_name: data.requesterName,
    requester_email: data.requesterEmail.toLowerCase(),
    requester_mobile: data.requesterMobile,
    details: data.details,
    privacy_consent: true,
    status: "received",
  });

  if (error) {
    console.error("Failed to save data request:", error);
    return NextResponse.json(
      { error: "Could not save your request. Please try emailing us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json({ referenceCode }, { status: 201 });
}
