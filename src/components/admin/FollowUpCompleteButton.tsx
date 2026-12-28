"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export function FollowUpCompleteButton({
  followUpId,
  leadId,
  actorId,
}: {
  followUpId: string;
  leadId: string;
  actorId: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);

  const handleComplete = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    setBusy(true);
    try {
      await supabase
        .from("follow_ups")
        .update({ completed_at: new Date().toISOString() })
        .eq("id", followUpId);
      await supabase.from("lead_activities").insert({
        lead_id: leadId,
        actor_id: actorId,
        activity_type: "follow_up",
        summary: "Marked scheduled follow-up as completed.",
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Button size="sm" variant="outline" onClick={handleComplete} disabled={busy}>
      <Check className="h-3.5 w-3.5" aria-hidden="true" />
      Done
    </Button>
  );
}
