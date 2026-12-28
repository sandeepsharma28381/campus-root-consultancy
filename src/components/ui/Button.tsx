import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "gold" | "navy" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-white hover:bg-forest-dark border border-transparent shadow-xs",
  gold:
    "bg-gold text-navy hover:bg-gold-hover border border-transparent shadow-xs",
  navy:
    "bg-navy text-white hover:bg-navy-dark border border-transparent shadow-xs",
  outline:
    "bg-white text-navy border border-navy/20 hover:border-forest hover:text-forest",
  ghost:
    "bg-transparent text-navy hover:bg-navy-soft border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleProps = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleProps {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  )
);
Button.displayName = "Button";

export interface LinkButtonProps extends ButtonStyleProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  ariaLabel?: string;
}

export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ariaLabel,
}: LinkButtonProps) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={buttonStyles({ variant, size, className })}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={buttonStyles({ variant, size, className })}
    >
      {children}
    </Link>
  );
}
