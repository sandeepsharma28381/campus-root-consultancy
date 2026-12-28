import crypto from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

// Lightweight fallback limiter for local dev when Supabase isn't configured yet.
const memoryStore = new Map<string, { count: number; resetAt: number }>();

export function hashRateLimitKey(raw: string): string {
  const salt = process.env.RATE_LIMIT_SALT || "campus-root-local-salt";
  return crypto.createHash("sha256").update(`${salt}:${raw}`).digest("hex").slice(0, 32);
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

export async function checkRateLimit(
  rawKey: string,
  maxRequests = 5,
  windowSeconds = 900
): Promise<boolean> {
  const key = hashRateLimitKey(rawKey);
  const admin = createSupabaseAdminClient();

  if (admin) {
    try {
      const { data, error } = await admin.rpc("check_rate_limit", {
        p_key: key,
        p_max_requests: maxRequests,
        p_window_seconds: windowSeconds,
      });
      if (!error && typeof data === "boolean") {
        return data;
      }
    } catch {
      // Fall through to memory limiter safely.
    }
  }

  const now = Date.now();
  const entry = memoryStore.get(key);
  if (!entry || entry.resetAt <= now) {
    memoryStore.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= maxRequests;
}
