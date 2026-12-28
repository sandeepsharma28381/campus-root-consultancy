import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/env";
import { getLogoSrc } from "@/lib/logo";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();
  const logoSrc = getLogoSrc();

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-md card-subtle p-7 sm:p-9">
        <div className="mb-6 text-center">
          {logoSrc ? (
            <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-2xl bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoSrc}
                alt={BUSINESS.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ) : (
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
          )}
          <h1 className="font-heading text-2xl font-bold text-navy">
            {BUSINESS.shortName} Admin
          </h1>
          <p className="mt-1 text-sm text-muted">
            Sign in to manage enquiries, follow-ups, and verified content.
          </p>
        </div>

        <LoginForm
          supabaseConfigured={configured}
          nextPath={params.next || "/admin"}
        />

        <div className="mt-6 border-t border-line pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-forest hover:underline"
          >
            ← Back to public website
          </Link>
        </div>
      </div>
    </main>
  );
}
