import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Privacy Policy | BRIX",
  description:
    "How BRIX handles the information you share through this website.",
};

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-hairline">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4 sm:px-6">
          <Link href="/" aria-label="BRIX — back to home" className="relative">
            <Logo />
          </Link>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: November 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-body [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink">
          <section>
            <h2>What we collect</h2>
            <p className="mt-2">
              When you apply to the Founding Design Partner Program or join the
              early access list, we collect the information you provide: your
              name, work email, company details, and your answers about how your
              team currently manages projects.
            </p>
          </section>

          <section>
            <h2>How we use it</h2>
            <p className="mt-2">
              We use this information to evaluate design partner applications,
              contact selected companies, and send product updates to early
              access subscribers. We don&rsquo;t sell your information or share
              it with third parties for their own marketing.
            </p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p className="mt-2">
              You can ask us to update or delete the information you submitted
              at any time by reaching out through the application form on the
              home page.
            </p>
          </section>

          <section>
            <h2>About BRIX</h2>
            <p className="mt-2">
              BRIX is currently in development. This policy covers this website
              only; a full product privacy policy will be published alongside
              the product.
            </p>
          </section>
        </div>

        <p className="mt-12">
          <Link
            href="/"
            className="font-display text-sm font-semibold text-ink2 hover:text-ink"
          >
            ← Back to the BRIX home page
          </Link>
        </p>
      </main>
    </>
  );
}
