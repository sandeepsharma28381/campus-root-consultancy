import { createClient } from "@supabase/supabase-js";
import { isSupabaseAdminConfigured } from "@/lib/env";

/**
 * Server-only Supabase admin client (bypasses RLS).
 * NEVER import this file into Client Components or expose SUPABASE_SERVICE_ROLE_KEY.
 */
export function createSupabaseAdminClient() {
  if (!isSupabaseAdminConfigured()) return null;

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}
