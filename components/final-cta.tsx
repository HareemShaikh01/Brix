import { ButtonLink } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { EarlyAccessForm } from "./forms/early-access-form";

export function FinalCta() {
  return (
    <section className="blueprint-grid relative overflow-hidden" aria-labelledby="final-cta-heading">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white via-warm/60 to-white"
      />
      <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <Reveal>
          <h2
            id="final-cta-heading"
            className="font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-5xl"
          >
            Construction is complex.{" "}
            <span className="text-ink2">Your software doesn&rsquo;t have to be.</span>
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-body sm:text-lg">
            <p className="font-display font-semibold text-ink">
              Less administration. Minimal input. Intelligent automation.
            </p>
            <p>
              We&rsquo;re building a simpler way to manage construction projects
              — and we&rsquo;d like the people who manage them every day to help
              shape it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="#apply" variant="primary">
              Become a Founding Design Partner
            </ButtonLink>
            <ButtonLink href="#early-access" variant="secondary">
              Join the Early Access List
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div
            id="early-access"
            className="mt-12 scroll-mt-24 rounded-2xl border border-hairline bg-white p-6 text-left shadow-soft sm:p-8"
          >
            <p className="font-display text-base font-semibold text-ink">
              Not ready to apply? Get updates instead.
            </p>
            <p className="mt-1 mb-5 text-sm text-body">
              Join the early access list and we&rsquo;ll keep you posted as BRIX
              takes shape.
            </p>
            <EarlyAccessForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
