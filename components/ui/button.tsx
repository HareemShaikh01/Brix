import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost-light" | "primary-on-blue";

const base =
  "inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 text-center font-display text-sm font-semibold transition-colors duration-200 sm:w-auto";

const variants: Record<Variant, string> = {
  primary:
    "bg-copper text-white shadow-soft hover:bg-copper-dark active:bg-copper-dark",
  secondary:
    "border border-hairline bg-white text-ink shadow-soft hover:border-ink2/40 hover:bg-warm",
  "ghost-light":
    "border border-white/30 bg-transparent text-white hover:bg-white/10",
  "primary-on-blue":
    "bg-copper text-white shadow-lift hover:bg-copper-dark",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = href.startsWith("http");
  const className = `${base} ${variants[variant]}`;

  if (external) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}

export function Eyebrow({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "white";
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-xs font-medium tracking-[0.18em] uppercase ${
        tone === "blue" ? "text-ink2" : "text-white/70"
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-copper" />
      {children}
    </p>
  );
}
