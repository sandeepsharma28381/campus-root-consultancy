import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

export async function getCurrentStaff(): Promise<{
  userId: string;
  profile: Profile;
} | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!profile) return null;
  return { userId: user.id, profile: profile as Profile };
}

export async function requireStaffPage() {
  const staff = await getCurrentStaff();
  if (!staff) {
    redirect("/admin/login");
  }
  return staff;
}

export async function requireAdminPage() {
  const staff = await requireStaffPage();
  if (staff.profile.role !== "admin") {
    redirect("/admin");
  }
  return staff;
}
