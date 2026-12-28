import { requireAdminPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { UsersManagerClient } from "@/components/admin/UsersManagerClient";
import type { Profile } from "@/types/database";

export default async function AdminUsersPage() {
  const { profile } = await requireAdminPage();
  const supabase = await createSupabaseServerClient();

  const { data } = supabase
    ? await supabase.from("profiles").select("*").order("created_at")
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          User Management
        </h1>
        <p className="mt-1 text-sm text-muted">
          Admin-only access. Create Counsellor or Admin accounts — public sign-up is
          disabled.
        </p>
      </div>

      <UsersManagerClient
        users={(data as Profile[]) ?? []}
        currentUserId={profile.id}
      />
    </div>
  );
}
