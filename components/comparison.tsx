
import { Check, CheckCheck, Minus } from "lucide-react";
import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

/**
 * Capability states:
 * "yes"      — established in reviewed public product documentation
 * "partial" — partially established or limited scope
 * "unknown" — not established in the information we reviewed
 * Every BRIX value is a planned capability and renders with an asterisk.
 */
type Cell = "yes" | "partial" | "unknown";

const columns = [
  "BRIX",
  "Procore",
  "Autodesk Forma / Build",
  "Raken",
  "Sitemate",
  "Valoon",
] as const;

// Matrix derived from public product documentation reviewed in November 2026.
const rows: {
  feature: string;
  cells: [Cell, ...Cell[]];
}[] = [
  {
    feature: "Voice input for site reports",
    cells: ["yes", "partial", "unknown", "partial", "yes", "yes"],
  },
  {
    feature: "AI drafts a structured report from voice/notes",
    cells: ["yes", "yes", "unknown", "unknown", "yes", "yes"],
  },
  {
    feature: "Offline report entry",
    cells: ["yes", "yes", "yes", "yes", "yes", "unknown"],
  },
  {
    feature: "On-device (offline) AI processing",
    cells: ["yes", "unknown", "unknown", "unknown", "unknown", "unknown"],
  },
  {
    feature: "Human confirmation before AI output is final",
    cells: ["yes", "yes", "unknown", "unknown", "yes", "unknown"],
  },
  {
    feature: "Drawing/specification Q&A with source references",
    cells: ["yes", "unknown", "unknown", "unknown", "unknown", "unknown"],
  },
];

const labelFor: Record<Cell, string> = {
  yes: "Established in reviewed product documentation",
  partial: "Partially established or limited scope",
  unknown: "Not established in the information we reviewed",
};

function CellValue({ cell, isBrix }: { cell: Cell; isBrix: boolean }) {
  return (
    <span className="inline-flex items-center justify-center gap-1.5">
      {cell === "yes" ? (
        <CheckCheck
          aria-hidden="true"
          className={`h-4 w-4 stroke-[2.5] ${
            isBrix ? "text-copper-dark" : "text-ink2"
          }`}
        />
      ) : cell === "partial" ? (
        <Check
          aria-hidden="true"
          className="h-4 w-4 stroke-[2.5] text-muted"
        />
      ) : (
        <Minus
          aria-hidden="true"
          className="h-4 w-4 text-muted"
        />
      )}

      <span className="sr-only">
        {isBrix ? "Planned capability — " : ""}
        {labelFor[cell]}
      </span>

      {isBrix && (
        <span
          aria-hidden="true"
          className="font-mono text-[10px] text-copper-dark"
        >
          *
        </span>
      )}
    </span>
  );
}

export function Comparison() {
  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="scroll-mt-16 overflow-hidden bg-paper"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        {/* INTRO */}
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>BRIX vs existing platforms</Eyebrow>

            <h2
              id="comparison-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Powerful software is good.{" "}
              <span className="text-copper-dark">
                Effortless software is better.
              </span>
            </h2>

            <div className="mt-6 max-w-2xl border-l-[3px] border-copper pl-5">
              <p className="text-base leading-relaxed text-body">
                Existing construction platforms offer a wide range of
                capabilities. BRIX is being designed around a different
                priority: making essential construction workflows simpler
                and reducing the manual effort behind everyday project
                management.
              </p>
            </div>
          </div>
        </Reveal>

        {/* COMPARISON TABLE — CONTENT UNCHANGED */}
        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden rounded-xl border border-hairline bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Planned BRIX capabilities compared with existing construction
                  platforms. BRIX capabilities are planned, not released.
                </caption>

                <thead>
                  <tr className="bg-ink text-white">
                    <th
                      scope="col"
                      className="px-5 py-4 font-display text-xs font-semibold tracking-wide uppercase"
                    >
                      Feature
                    </th>

                    {columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        className={`px-4 py-4 text-center font-display text-xs font-semibold tracking-wide uppercase ${
                          col === "BRIX" ? "bg-ink2" : ""
                        }`}
                      >
                        {col}
                        {col === "BRIX" && (
                          <span
                            aria-hidden="true"
                            className="text-copper-soft"
                          >
                            *
                          </span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-t border-hairline ${
                        i % 2 === 1 ? "bg-paper/60" : "bg-white"
                      }`}
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 text-left text-sm font-medium text-ink"
                      >
                        {row.feature}
                      </th>

                      {row.cells.map((cell, ci) => (
                        <td
                          key={columns[ci]}
                          className={`px-4 py-4 text-center ${
                            ci === 0 ? "bg-copper-soft/40" : ""
                          }`}
                        >
                          <CellValue cell={cell} isBrix={ci === 0} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* LEGEND AND DISCLAIMERS — CONTENT UNCHANGED */}
        {/* <Reveal delay={160}>
          <div className="mt-6 space-y-3 text-xs text-muted">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              <li className="flex items-center gap-2">
                <CheckCheck className="h-4 w-4 stroke-[2.5] text-ink2" />
                Established in reviewed product documentation
              </li>

              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 stroke-[2.5] text-muted" />
                Partially established or limited scope
              </li>

              <li className="flex items-center gap-2">
                <Minus className="h-4 w-4 text-muted" />
                Not established in the information we reviewed
              </li>
            </ul>

            <p>
              * Every BRIX capability marked above is planned, not released.
              BRIX is currently in development.
            </p>

            <p>
              A dash means the capability was not established in the information
              we reviewed — it does not necessarily mean a platform lacks it.
              Competitor information is based on public product documentation
              reviewed in November 2026.
            </p>
          </div>
        </Reveal> */}

        {/* CLOSING MESSAGE — CONTENT UNCHANGED */}
        <Reveal delay={200}>
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <p className="text-base text-body">
              BRIX isn&rsquo;t competing to have the most features.
              We&rsquo;re building around a better question:
            </p>

            <p className="mt-4 font-display text-xl leading-snug font-semibold text-ink sm:text-2xl">
              How much can software take care of while asking the user to do as
              little as possible?
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
