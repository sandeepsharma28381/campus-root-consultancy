"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export function LoginForm({
  supabaseConfigured,
  nextPath = "/admin",
}: {
  supabaseConfigured: boolean;
  nextPath?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase environment variables are not configured yet.");
      return;
    }

    setLoading(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message || "Invalid email or password.");
        return;
      }

      const safeNext = nextPath.startsWith("/admin") ? nextPath : "/admin";
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Could not sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {!supabaseConfigured ? (
        <div className="rounded-xl border border-gold/60 bg-gold-soft p-4 text-xs leading-relaxed text-navy">
          <strong>Setup pending:</strong> Connect Supabase by copying{" "}
          <code>.env.example</code> to <code>.env.local</code>, filling in your
          Supabase URL/keys, and running the SQL migrations in{" "}
          <code>supabase/migrations/</code>. No public sign-up is enabled.
        </div>
      ) : null}

      <div>
        <label htmlFor="admin-email" className="block text-sm font-semibold text-navy">
          Staff Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy focus:border-forest focus:outline-none"
          placeholder="staff@campusrootconsultancy.com"
        />
      </div>

      <div>
        <label htmlFor="admin-password" className="block text-sm font-semibold text-navy">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy focus:border-forest focus:outline-none"
          placeholder="••••••••••"
        />
      </div>

      {error ? (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={loading || !supabaseConfigured}
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        {loading ? "Signing in..." : "Sign In"}
      </Button>

      <p className="text-center text-xs text-muted">
        Staff accounts are created exclusively by an Admin. Public sign-up is
        disabled.
      </p>
    </form>
  );
}
