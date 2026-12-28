import { requireAdminPage } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DataRequestsClient } from "@/components/admin/DataRequestsClient";
import type { DataRequest } from "@/types/database";

export default async function AdminDataRequestsPage() {
  const { profile } = await requireAdminPage();
  const supabase = await createSupabaseServerClient();

  const { data } = supabase
    ? await supabase
        .from("data_requests")
        .select("*")
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
          Data Requests
        </h1>
        <p className="mt-1 text-sm text-muted">
          Review correction and deletion requests submitted from <code>/data-request</code>.
        </p>
      </div>

      <DataRequestsClient
        requests={(data as DataRequest[]) ?? []}
        adminId={profile.id}
      />
    </div>
  );
}
