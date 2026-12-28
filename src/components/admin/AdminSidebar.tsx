"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  CalendarClock,
  FileText,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Profile } from "@/types/database";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, adminOnly: false },
  { href: "/admin/leads", label: "Leads", icon: Inbox, adminOnly: false },
  { href: "/admin/follow-ups", label: "Follow-ups", icon: CalendarClock, adminOnly: false },
  { href: "/admin/admissions", label: "Admissions", icon: GraduationCap, adminOnly: false },
  { href: "/admin/cms", label: "CMS", icon: FileText, adminOnly: true },
  { href: "/admin/reports", label: "Reports", icon: BarChart3, adminOnly: false },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
  { href: "/admin/data-requests", label: "Data Requests", icon: ShieldAlert, adminOnly: true },
];

export function AdminSidebar({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.adminOnly || profile.role === "admin"
  );

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/15 px-5 py-5">
        <Link href="/admin" className="block font-heading text-lg font-bold text-white">
          Campus <span className="text-gold">Root</span>
        </Link>
        <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/70">
          {profile.role === "admin" ? "Admin Console" : "Counsellor Portal"}
        </p>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin navigation">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-forest text-white font-semibold"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/15 p-4">
        <p className="truncate text-sm font-semibold text-white">
          {profile.full_name}
        </p>
        <p className="truncate text-xs text-white/70">{profile.email}</p>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between bg-navy px-4 text-white lg:hidden">
        <span className="font-heading text-base font-bold">
          Campus <span className="text-gold">Root</span> Admin
        </span>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle admin menu"
          className="rounded-lg p-1.5 hover:bg-white/10"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="w-64 bg-navy shadow-xl">{navContent}</div>
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="flex-1 bg-black/40"
            onClick={() => setOpen(false)}
          />
        </div>
      ) : null}

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:bg-navy">
        {navContent}
      </aside>
    </>
  );
}
