import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

const steps = [
  {
    num: "01",
    title: "Capture",
    body: "Provide essential site updates through natural voice input or simple interactions.",
  },
  {
    num: "02",
    title: "Automate",
    body: "AI transforms raw updates into structured information, reducing repetitive administrative work.",
  },
  {
    num: "03",
    title: "Validate",
    body: "BRIX applies structured validation and calculation logic. Engineers review and confirm important records.",
  },
  {
    num: "04",
    title: "Connect",
    body: "Confirmed information feeds into relevant project records, progress tracking, and material information.",
  },
  {
    num: "05",
    title: "Stay Informed",
    body: "Get a clear overview of project activity without having to manually compile information from multiple workflows.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-paper" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
            <h2
              id="how-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl"
            >
              You focus on the project.{" "}
              <span className="text-ink2">BRIX handles the busywork.</span>
            </h2>
          </Reveal>
        </div>

        {/* Horizontal filmstrip on desktop, vertical numbered path on mobile */}
        <ol className="relative mt-14 space-y-10 md:space-y-0 md:grid md:grid-cols-5 md:gap-6">
          {/* connecting line — mobile (vertical) */}
          <span
            aria-hidden="true"
            className="draw-line-y absolute top-2 bottom-2 left-[7px] w-px bg-hairline md:hidden"
          />
          {/* connecting line — desktop */}
          <span
            aria-hidden="true"
            className="draw-line-x absolute top-[7px] right-2 left-2 hidden h-px bg-hairline md:block"
          />
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 70}>
              <li className="relative pl-10 md:pl-0 md:pt-10">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-copper bg-paper md:top-0 md:left-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-copper" />
                </span>
                <p className="font-mono text-sm font-medium text-ink2">
                  {step.num}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="mt-16 text-center font-display text-lg font-semibold text-ink sm:text-xl">
            Less manual work. <span className="text-ink2">More operational visibility.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
