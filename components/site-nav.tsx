
"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#approach", label: "Our Approach" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#comparison", label: "Comparison" },
  { href: "#partners", label: "Founding Partners" },
];

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Image
      src={tone === "dark" ? "/logo.png" : "/white-logo.png"}
      alt="BRIX"
      width={150}
      height={70}
      priority
      className="h-11 w-auto object-contain"
    />
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 box-border w-full bg-transparent px-4 pt-3 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="flex h-16 w-full items-center justify-between rounded-full border border-hairline bg-white/95 px-5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 sm:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="BRIX — back to top"
          className="relative shrink-0 transition-transform duration-300 hover:scale-[1.03]"
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative whitespace-nowrap text-sm font-medium text-body transition-colors duration-300 hover:text-copper after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-copper after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 lg:block">
          <a
            href="#partners"
            className="inline-flex items-center rounded-lg bg-copper px-5 py-2.5 font-display text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-dark hover:shadow-md active:translate-y-0"
          >
            Become a Founding Partner
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-all duration-300 hover:bg-paper hover:text-copper active:scale-90 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-5 w-5 transition-transform duration-300" />
          ) : (
            <Menu className="h-5 w-5 transition-transform duration-300" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`mt-2 w-full overflow-hidden rounded-2xl border border-hairline bg-white shadow-lg transition-all duration-300 ease-in-out lg:hidden ${
          open
            ? "max-h-[500px] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 border-transparent opacity-0"
        }`}
      >
        <ul className="space-y-1 p-4">
          {links.map((link, index) => (
            <li
              key={link.href}
              style={{
                transitionDelay: open ? `${index * 45}ms` : "0ms",
              }}
              className={`transition-all duration-300 ${
                open
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-body transition-all duration-200 hover:bg-paper hover:pl-6 hover:text-copper"
              >
                {link.label}
              </a>
            </li>
          ))}

          <li className="pt-2">
            <a
              href="#partners"
              onClick={() => setOpen(false)}
              className="block rounded-xl bg-copper px-4 py-3 text-center font-display text-sm font-semibold text-white transition-colors duration-300 hover:bg-copper-dark"
            >
              Become a Founding Partner
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
