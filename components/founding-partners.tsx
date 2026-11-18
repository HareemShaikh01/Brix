"use client";
import { useState } from "react";
import {
  Check,
  Gift,
  MessageSquare,
  Rocket,
  Users,
  ChevronDown,
} from "lucide-react";
import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { ApplicationForm } from "./forms/application-form";

const participation = [
  "Share how your team currently manages construction projects.",
  "Explore early designs and prototypes with us.",
  "Tell us what works, what doesn't, and what's missing.",
  "Join occasional, short feedback discussions.",
];

const benefits = [
  {
    icon: Rocket,
    title: "First access to BRIX",
    body: "Be among the first to experience BRIX when it's ready.",
  },
  {
    icon: Gift,
    title: "Complimentary early access",
    body: "Selected founding partners will receive complimentary access to the early product.",
  },
  {
    icon: MessageSquare,
    title: "Your input shapes the product",
    body: "Help influence the features, workflows, and decisions that matter to your team.",
  },
  {
    icon: Users,
    title: "Work directly with our team",
    body: "Share ideas and feedback directly with the people building BRIX.",
  },
];

export function FoundingPartners() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="scroll-mt-16 overflow-hidden bg-ink2"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">

        {/* INTRO */}
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow tone="white">
              Founding Design Partner Program
            </Eyebrow>

            <h2
              id="partners-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Help us build construction software that{" "}
              <span className="text-copper-soft">
                actually works on site.
              </span>
            </h2>

            <div className="mt-6 max-w-2xl border-l-[3px] border-copper pl-5">
              <p className="text-base leading-relaxed text-white/80">
                We're building BRIX with the people who understand
                construction management best. We'd love to learn how
                your team works and use your experience to shape
                software around what you actually need.
              </p>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-white/65">
              We're inviting a select group of construction companies
              to be part of the design and development process.
            </p>
          </div>
        </Reveal>

        {/* PARTICIPATION + BENEFITS */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">

          {/* WHAT PARTICIPATION INVOLVES */}
          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <MessageSquare className="h-5 w-5 text-copper-soft" />
                </span>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-copper-soft uppercase">
                    Your part
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    What does participation involve?
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/65">
                Nothing complicated. Just a chance to share your
                experience and help us understand what construction
                teams really need.
              </p>

              <ul className="mt-7 space-y-5">
                {participation.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper/20">
                      <Check
                        className="h-3 w-3 text-copper-soft"
                        aria-hidden="true"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* WHAT THEY GET */}
          <Reveal delay={140}>
            <div className="h-full rounded-2xl border border-copper/30 bg-white/[0.07] p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-copper/15">
                  <Gift className="h-5 w-5 text-copper-soft" />
                </span>

                <div>
                  <p className="text-xs font-semibold tracking-wider text-copper-soft uppercase">
                    Your benefits
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    What do you get?
                  </h3>
                </div>
              </div>

              <ul className="mt-8 space-y-6">
                {benefits.map((benefit) => (
                  <li
                    key={benefit.title}
                    className="flex gap-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                      <benefit.icon className="h-5 w-5 text-copper-soft" />
                    </span>

                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {benefit.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">
                        {benefit.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/50">
                Complimentary early access is offered to selected
                Founding Design Partners. BRIX is currently in
                development.
              </p>
            </div>
          </Reveal>
        </div>

      

        {/* APPLICATION FORM — HIDDEN BY DEFAULT */}
        <Reveal delay={200}>
          <div id="apply" className="mt-12 scroll-mt-24">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 text-center sm:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Let's build something that works for you.
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/65">
                Interested in shaping the future of construction management?
                We'd love to hear about your team.
              </p>

              <button
                type="button"
                onClick={() => setShowForm((prev) => !prev)}
                aria-expanded={showForm}
                aria-controls="partner-application-form"
                className="mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-copper px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-dark"
              >
                {showForm
                  ? "Close Application Form"
                  : "Apply to Become a Founding Design Partner"}

                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showForm ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {showForm && (
              <div
                id="partner-application-form"
                className="mt-6 rounded-2xl bg-white p-6 shadow-lift animate-in fade-in slide-in-from-top-3 duration-300 sm:p-10"
              >
                <div className="max-w-2xl">
                  <Eyebrow>Founding Design Partner Application</Eyebrow>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    Tell us about your team.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-body">
                    A little about your company and how you currently manage
                    projects is all we need to get started.
                  </p>
                </div>

                <div className="mt-8">
                  <ApplicationForm />
                </div>
              </div>
            )}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
