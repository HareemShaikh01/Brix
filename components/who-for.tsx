
import {
  BriefcaseBusiness,
  Building2,
  HardHat,
  Users,
} from "lucide-react";
import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

const audiences = [
  {
    icon: HardHat,
    title: "Site Engineers",
    body: "Spend less time on daily reporting and more time on site activities.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Project Managers",
    body: "Stay informed about project progress, delays, and activities.",
  },
  {
    icon: Building2,
    title: "Business Owners",
    body: "Get a clearer overview of operations without managing another complicated system.",
  },
  {
    icon: Users,
    title: "Small & Mid-Sized Contractors",
    body: "Access practical project intelligence without an extensive software ecosystem.",
  },
];

export function WhoFor() {
  return (
    <section
      id="who-for"
      className="bg-paper"
      aria-labelledby="who-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        {/* SECTION INTRO */}
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>Who BRIX is for</Eyebrow>

            <h2
              id="who-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Built for the people who keep construction moving.
            </h2>

            <div className="mt-6 max-w-2xl border-l-[3px] border-copper pl-5">
              <p className="text-base leading-relaxed text-body">
                BRIX is being designed for construction teams that want
                better project visibility without unnecessary software
                overhead.
              </p>
            </div>
          </div>
        </Reveal>

        {/* AUDIENCE CARDS */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, i) => (
            <Reveal key={audience.title} delay={i * 70}>
              <article className="group h-full rounded-xl border border-hairline bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:shadow-lift sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-copper-soft transition-colors duration-300 group-hover:bg-copper/15">
                  <audience.icon className="h-5 w-5 text-copper-dark" />
                </span>

                <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-ink">
                  {audience.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-body">
                  {audience.body}
                </p>

                <div className="mt-6 h-[2px] w-8 rounded-full bg-copper/50 transition-all duration-300 group-hover:w-14 group-hover:bg-copper" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
