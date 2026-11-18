
import {
  Mic,
  Sparkles,
  ShieldCheck,
  Network,
} from "lucide-react";

import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

const principles = [
  {
    icon: Mic,
    title: "Minimal Input",
    body: "Capture information naturally without navigating complicated forms.",
  },
  {
    icon: Sparkles,
    title: "Intelligent Assistance",
    body: "AI handles repetitive information processing and routine tasks.",
  },
  {
    icon: ShieldCheck,
    title: "Human Control",
    body: "Review and approve important actions before they're finalized.",
  },
  {
    icon: Network,
    title: "Connected Records",
    body: "Keep project information organized and accessible in one place.",
  },
];

export function MeetBrix() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative scroll-mt-16 overflow-hidden bg-paper"
    >
      <style>{`
        @keyframes brix-orbit {
          from {
            transform: rotate(0deg) translateX(9px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(9px) rotate(-360deg);
          }
        }

        @keyframes brix-line {
          0% {
            transform: scaleX(0);
            transform-origin: left;
          }
          50% {
            transform: scaleX(1);
            transform-origin: left;
          }
          51% {
            transform-origin: right;
          }
          100% {
            transform: scaleX(0);
            transform-origin: right;
          }
        }

        .brix-orbit {
          animation: brix-orbit 9s linear infinite;
        }

        .brix-line {
          animation: brix-line 4s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .brix-orbit,
          .brix-line {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">

        {/* INTRO */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Meet BRIX</Eyebrow>

            <h2
              id="approach-heading"
              className="mt-4 max-w-2xl font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              You manage the project.
              <span className="text-copper-dark">
                {" "}BRIX takes care of the busywork.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative max-w-lg border-l-[3px] border-copper pl-5 lg:mb-1">
              <div className="space-y-4 text-base leading-relaxed text-body">
                <p>
                  BRIX is designed to work around the way construction teams
                  already operate.
                </p>
                <p>
                  Instead of making teams spend hours entering information and
                  maintaining records, BRIX helps capture, organize, analyze,
                  and connect project information automatically.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* KEY MESSAGE */}
        <Reveal delay={180}>
          <div className="relative mt-12 flex items-center gap-4 overflow-hidden rounded-xl border border-copper/20 bg-white px-5 py-5 sm:px-7">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-copper-soft">
              <span className="absolute h-2 w-2 rounded-full bg-copper brix-orbit" />
              <span className="h-2 w-2 rounded-full bg-copper" />
            </div>

            <p className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
              Less manual input. More work taken care of.{" "}
              <span className="text-copper-dark">
                You stay in control.
              </span>
            </p>

            <div className="absolute bottom-0 left-0 h-[2px] w-full bg-copper/10">
              <div className="brix-line h-full w-full bg-copper" />
            </div>
          </div>
        </Reveal>

        {/* FOUR PRINCIPLES */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 100}>
              <article className="group h-full rounded-xl border border-hairline bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:shadow-lg hover:shadow-ink/5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-copper-soft text-copper-dark transition-all duration-300 group-hover:scale-110 group-hover:bg-copper group-hover:text-white">
                  <principle.icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-[-6deg]" />
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-ink">
                  {principle.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-body">
                  {principle.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
