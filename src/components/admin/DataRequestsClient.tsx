"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatDateIN } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import type { DataRequest, DataRequestStatus } from "@/types/database";

export function DataRequestsClient({
  requests,
  adminId,
}: {
  requests: DataRequest[];
  adminId: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);

  const updateStatus = async (id: string, status: DataRequestStatus) => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    try {
      await supabase
        .from("data_requests")
        .update({
          status,
          handled_by: adminId,
          resolved_at: status === "completed" || status === "declined" ? new Date().toISOString() : null,
        })
        .eq("id", id);
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  if (requests.length === 0) {
    return (
      <Card className="p-10 text-center text-sm text-muted">
        No data correction or deletion requests received yet.
      </Card>
    );
  }

  return (
    <Card className="divide-y divide-line p-0 overflow-hidden">
      {requests.map((req) => (
        <div key={req.id} className="space-y-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong className="text-navy">{req.requester_name}</strong>{" "}
              <span className="text-xs text-muted">({req.reference_code})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="navy">{req.request_type}</Badge>
              <Badge tone={req.status === "completed" ? "forest" : "warning"}>
                {req.status}
              </Badge>
            </div>
          </div>
          <p className="text-xs text-muted">
            {req.requester_email} • {req.requester_mobile} •{" "}
            {formatDateIN(req.created_at)}
          </p>
          <p className="rounded-xl bg-cream/70 p-3 text-sm text-navy">
            {req.details}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={busy} onClick={() => updateStatus(req.id, "verifying")}>
              Mark Verifying
            </Button>
            <Button size="sm" variant="primary" disabled={busy} onClick={() => updateStatus(req.id, "completed")}>
              Mark Completed
            </Button>
            <Button size="sm" variant="ghost" disabled={busy} onClick={() => updateStatus(req.id, "declined")}>
              Decline
            </Button>
          </div>
        </div>
      ))}
    </Card>
  );
}
