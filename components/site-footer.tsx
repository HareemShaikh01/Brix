import { Logo } from "./site-nav";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#approach", label: "Our Approach" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#comparison", label: "Comparison" },
  { href: "#partners", label: "Founding Partners" },
  { href: "#apply", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-4 font-display text-sm font-semibold text-white">
              Construction Management. Without the Complexity.
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Making construction site intelligence simpler through intuitive
              workflows and intelligent automation.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs">
            © 2026 BRIX. All rights reserved. BRIX is currently in development;
            product capabilities described on this page are planned, not
            released.
          </p>
        </div>
      </div>
    </footer>
  );
}
