"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Badge, Card } from "@/components/ui/Primitives";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/types/database";

export function UsersManagerClient({
  users,
  currentUserId,
}: {
  users: Profile[];
  currentUserId: string;
}) {
  const router = useRouter();
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<"counsellor" | "admin">("counsellor");
  const [msg, setMsg] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, role }),
      });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(body?.error || "Failed to create user.");
      setFullName("");
      setEmail("");
      setPassword("");
      setMsg("Staff account created.");
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Error creating user.");
    } finally {
      setBusy(false);
    }
  };

  const toggleActive = async (user: Profile) => {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !user.is_active }),
      });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) throw new Error(body?.error || "Update failed.");
      setMsg(`${user.full_name} ${user.is_active ? "deactivated" : "reactivated"}.`);
      router.refresh();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {msg ? (
        <div role="status" className="rounded-xl border border-forest/30 bg-forest-soft px-4 py-2.5 text-sm font-medium text-forest">
          {msg}
        </div>
      ) : null}

      <Card className="p-6">
        <h2 className="font-heading text-lg font-semibold text-navy">
          Create Staff Account
        </h2>
        <form onSubmit={createUser} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            required
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
          />
          <input
            type="password"
            required
            minLength={10}
            placeholder="Temp password (10+ chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "counsellor" | "admin")}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy"
          >
            <option value="counsellor">Counsellor</option>
            <option value="admin">Admin</option>
          </select>
          <Button type="submit" variant="gold" size="sm" disabled={busy}>
            Create User
          </Button>
        </form>
      </Card>

      <Card className="p-0 overflow-hidden">
        <div className="divide-y divide-line">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-navy">{u.full_name}</strong>
                  <Badge tone={u.role === "admin" ? "navy" : "forest"}>
                    {u.role}
                  </Badge>
                  <Badge tone={u.is_active ? "forest" : "warning"}>
                    {u.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-muted">{u.email}</p>
              </div>
              {u.id !== currentUserId ? (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={busy}
                  onClick={() => toggleActive(u)}
                >
                  {u.is_active ? "Deactivate" : "Reactivate"}
                </Button>
              ) : (
                <span className="text-xs text-muted">Current user</span>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
