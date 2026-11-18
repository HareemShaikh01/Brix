import {
  ArrowRight,
  Check,
  CheckCircle2,
  Mic,
  Package,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "./ui/reveal";

const waveHeights = [10, 16, 22, 14, 26, 18, 12, 24, 16, 9, 20, 13];

const reportRows = [
  { label: "Labour on site", value: "24 workers · 3 crews" },
  { label: "Concrete pour", value: "Zone C — complete" },
  { label: "Delay", value: "Rainfall — approx. 2h" },
];

const stages = [
  {
    title: "Voice input",
    caption: "A site engineer records a natural voice update.",
  },
  {
    title: "Structured data",
    caption: "BRIX transforms it into a structured report draft.",
  },
  {
    title: "Engineer review",
    caption: "The engineer reviews and confirms the record.",
  },
  {
    title: "Connected records",
    caption: "Confirmed information feeds project records and progress.",
  },
];

/**
 * One meaningful BRIX workflow, shown end to end: a voice update becoming a
 * confirmed, connected project record. Purely conceptual — the product is in
 * development. Understandable with animations disabled; the micro-animations
 * (waveform, processing dots, confirmation pop) only illustrate behavior.
 */
export function DashboardMock() {
  return (
    <div className="relative">
      {/* Stage rail */}
      <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* connecting line — mobile (vertical) */}
        <span
          aria-hidden="true"
          className="draw-line-y absolute top-2 bottom-2 left-[7px] w-px bg-hairline sm:hidden"
        />
        {/* connecting line — desktop */}
        <span
          aria-hidden="true"
          className="draw-line-x absolute top-[7px] right-2 left-2 hidden h-px bg-hairline lg:block"
        />
        {stages.map((stage, i) => (
          <Reveal key={stage.title} delay={i * 70}>
            <li className="relative pl-10 sm:pl-0 lg:pt-10">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-copper bg-white sm:top-0 sm:left-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              </span>
              <p className="font-mono text-xs font-medium text-muted">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-base font-bold text-ink">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {stage.caption}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {/* 1 — Voice capture */}
        <div
          aria-hidden="true"
          className="rounded-lg border border-hairline bg-white p-5 shadow-soft"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper">
              <Mic className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-ink">
                Site voice note
              </p>
              <p className="font-mono text-[11px] text-muted">0:42 · today 07:12</p>
            </div>
            <span className="ml-auto flex items-center gap-1.5 rounded-full border border-hairline px-2.5 py-1 text-[10px] font-medium text-muted">
              <span className="process-dot h-1.5 w-1.5 rounded-full bg-copper" />
              Recording
            </span>
          </div>
          <span className="mt-4 flex h-8 items-end gap-[3px]">
            {waveHeights.map((h, i) => (
              <span
                key={i}
                className="eq-bar w-[3px] rounded-full bg-copper-dark/50"
                style={{ height: `${h}px`, animationDelay: `${i * 0.09}s` }}
              />
            ))}
          </span>
          <p className="mt-3 border-l-2 border-copper/40 pl-3 text-xs leading-relaxed text-body">
            &ldquo;Pour finished in zone C around eleven, about twenty four
            workers on, still waiting on the rebar delivery.&rdquo;
          </p>
        </div>

        {/* 2 — Structured draft */}
        <div
          aria-hidden="true"
          className="rounded-lg border border-hairline bg-white p-5 shadow-soft"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-sm font-bold text-ink">
              Structured report
            </p>
            <span className="rounded-full border border-copper/30 bg-copper-soft px-2.5 py-1 text-[10px] font-medium text-copper-dark">
              Draft ready
            </span>
          </div>
          <dl className="mt-4 space-y-2.5 text-xs">
            {reportRows.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 text-muted">{row.label}</dt>
                <dd className="text-right font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-center gap-2 text-[11px] text-muted">
            <span className="flex gap-1">
              <span className="process-dot h-1.5 w-1.5 rounded-full bg-copper" />
              <span className="process-dot h-1.5 w-1.5 rounded-full bg-copper" style={{ animationDelay: "0.2s" }} />
              <span className="process-dot h-1.5 w-1.5 rounded-full bg-copper" style={{ animationDelay: "0.4s" }} />
            </span>
            Structuring and validating fields…
          </p>
        </div>

        {/* 3 — Confirmed & connected */}
        <div
          aria-hidden="true"
          className="relative rounded-lg border border-hairline bg-white p-5 shadow-soft"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-sm font-bold text-ink">
              Confirmed record
            </p>
            <span className="check-pop flex h-6 w-6 items-center justify-center rounded-full bg-copper">
              <Check className="h-3.5 w-3.5 text-white" />
            </span>
          </div>
          <p className="mt-3 text-xs text-muted">
            Reviewed and confirmed by S. Patel · 09:41
          </p>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li className="flex items-center gap-2.5 border-t border-hairline pt-2.5">
              <TrendingUp className="h-3.5 w-3.5 text-copper-dark" />
              <span className="text-ink">Progress — Zone C marked complete</span>
            </li>
            <li className="flex items-center gap-2.5 border-t border-hairline pt-2.5">
              <Package className="h-3.5 w-3.5 text-copper-dark" />
              <span className="text-ink">Materials — rebar shortage flagged</span>
            </li>
            <li className="flex items-center gap-2.5 border-t border-hairline pt-2.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-copper-dark" />
              <span className="text-ink">Daily record — filed and searchable</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclosure */}
      <p className="mt-8 flex items-center gap-2 text-xs text-muted">
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        Conceptual interface — BRIX is in development. This is not a screenshot
        of a finished product.
      </p>
    </div>
  );
}
