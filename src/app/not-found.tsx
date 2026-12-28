import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex-1 flex items-center justify-center px-4 py-20 sm:py-28"
    >
      <div className="max-w-lg w-full text-center card-subtle p-8 sm:p-10">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-wider text-forest">
          Page not found
        </p>
        <h1 className="mt-2 font-heading text-2xl sm:text-3xl font-semibold text-navy">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
          The page you&apos;re looking for may have moved, been unpublished, or does not exist yet.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            Back to Home
          </Link>
          <Link
            href="/apply"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-hover"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </main>
  );
}
