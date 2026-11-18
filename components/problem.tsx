
import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

const problems = [
  {
    title: "Too Much Manual Reporting",
    body: "Recording daily activities, tracking progress, and documenting delays takes valuable time away from actual site work.",
  },
  {
    title: "Information Scattered Everywhere",
    body: "Project updates live across WhatsApp, spreadsheets, documents, and conversations, making everything harder to track.",
  },
  {
    title: "Too Much Software Overhead",
    body: "Complex systems mean more training, constant updates, and unnecessary data entry just to keep things organized.",
  },
];

export function Problem() {
  return (
    <section className="bg-paper" aria-labelledby="problem-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
            <h2
              id="problem-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl"
            >
              Construction is demanding enough.{" "}
              <span className="text-ink2">
                Your software shouldn't make it harder.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
              The challenge isn't just managing construction. It's managing
              all the work that comes with managing it.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 60} className="bg-white">
              <article className="h-full p-7 transition-colors duration-200 hover:bg-warm/50 sm:p-8">
                <p className="font-mono text-xs font-medium text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {problem.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-lg font-semibold text-ink">
            Managing a construction project is already a full-time job.
            Managing the software shouldn't be.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
