import * as React from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type BadgeTone = "forest" | "navy" | "gold" | "neutral" | "warning";

const BADGE_TONES: Record<BadgeTone, string> = {
  forest: "bg-forest-soft text-forest border-forest/15",
  navy: "bg-navy-soft text-navy border-navy/15",
  gold: "bg-gold text-navy border-gold-hover/40",
  neutral: "bg-cream text-muted border-line",
  warning: "bg-gold-soft text-navy border-gold/50",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold leading-snug",
        BADGE_TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("card-subtle p-6", className)}>{children}</div>;
}

export function PlaceholderBlock({
  label,
  hint,
  aspectClass = "aspect-[4/3]",
  className,
}: {
  label: string;
  hint?: string;
  aspectClass?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy/25 bg-white/80 p-6 text-center",
        aspectClass,
        className
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest border border-line">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-navy">{label}</p>
      {hint ? <p className="mt-1.5 max-w-xs text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
