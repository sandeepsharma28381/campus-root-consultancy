import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "./Primitives";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  badge,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  badge?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 ? (
                    <ChevronRight className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
                  ) : null}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-forest transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-navy font-semibold" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-3xl">
          {badge ? (
            <div className="mb-4">
              <Badge tone="warning">{badge}</Badge>
            </div>
          ) : null}
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 font-heading text-3xl font-bold leading-tight text-navy sm:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-6">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
