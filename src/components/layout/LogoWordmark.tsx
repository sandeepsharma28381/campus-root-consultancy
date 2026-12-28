import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface LogoWordmarkProps {
  logoSrc: string | null;
  inverted?: boolean;
  className?: string;
}

export function LogoWordmark({
  logoSrc,
  inverted = false,
  className,
}: LogoWordmarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-offset-4",
        className
      )}
      aria-label={`${BUSINESS.name} — Home`}
    >
      {logoSrc ? (
        // Intentionally rendered with plain <img> to preserve exact original asset without redrawing or recolouring.
        // Square CSS framing hides only the blank outer margins of the uploaded landscape file.
        <span className="inline-flex items-center gap-2.5">
          <span
            className={cn(
              "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white",
              inverted ? "h-12 w-12 sm:h-14 sm:w-14 shadow-sm" : "h-11 w-11 sm:h-12 sm:w-12"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt={BUSINESS.name}
              className="h-full w-full object-cover object-center"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-heading text-base sm:text-lg font-bold tracking-tight",
                inverted ? "text-white" : "text-navy"
              )}
            >
              Campus <span className={inverted ? "text-gold" : "text-forest"}>Root</span>
            </span>
            <span
              className={cn(
                "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
                inverted ? "text-white/80" : "text-muted"
              )}
            >
              Consultancy
            </span>
          </span>
        </span>
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-base sm:text-lg font-bold tracking-tight",
              inverted ? "text-white" : "text-navy"
            )}
          >
            Campus <span className={inverted ? "text-gold" : "text-forest"}>Root</span>
          </span>
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
              inverted ? "text-white/80" : "text-muted"
            )}
          >
            Consultancy
          </span>
        </span>
      )}
    </Link>
  );
}
