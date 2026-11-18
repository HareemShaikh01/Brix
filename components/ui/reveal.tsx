"use client";

import type { ReactNode } from "react";

/**
 * Wrapper that opts a block into the page's one entrance pattern.
 * The animation itself is pure CSS (see .reveal in globals.css):
 * scroll-driven where supported, always visible otherwise — so content
 * is never hidden waiting on JavaScript.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={`reveal ${className}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
