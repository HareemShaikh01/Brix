
import {
  Mic,
  FileText,
  CheckCircle2,
  WifiOff,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  ClipboardCheck,
  ChartLine,
  Package,
  AlertTriangle,
  FileSearch,
  ArrowRight,
  Info,
  CircleCheck,
  Clock3,
  Activity,
} from "lucide-react";

import { Eyebrow } from "./ui/button";
import { Reveal } from "./ui/reveal";

const capabilities = [
  {
    number: "01",
    tag: "VOICE-FIRST SITE REPORTING",
    icon: Mic,
    title: "Report what's happening. Just say it.",
    description:
      "No lengthy forms or complicated data entry. Site engineers can speak their updates naturally, and BRIX turns them into structured report drafts.",
    bullets: [
      "Record daily updates using natural voice input.",
      "Capture labour, progress, delays, and material updates.",
      "Convert voice notes into structured report drafts.",
      "Review and edit information before confirming.",
    ],
    outcome: "Less time writing reports. More time managing the site.",
    visual: "voice",
  },
  {
    number: "02",
    tag: "OFFLINE-READY WORKFLOWS",
    icon: WifiOff,
    title: "Your work shouldn't stop when the internet does.",
    description:
      "Construction sites don't always have reliable connectivity. BRIX is being designed to keep essential reporting workflows available, even without an active internet connection.",
    bullets: [
      "Access essential offline reporting workflows.",
      "Capture site updates without an internet connection.",
      "Keep locally saved information available.",
      "Synchronize updates when connectivity returns.",
    ],
    outcome: "Keep site reporting moving, even in low-connectivity areas.",
    visual: "offline",
  },
  {
    number: "03",
    tag: "HUMAN-CONTROLLED AI AUTOMATION",
    icon: Sparkles,
    title: "Let AI handle the busywork. Keep humans in control.",
    description:
      "BRIX's AI agent is designed to process project information, organize records, identify relevant updates, and assist with routine workflows without taking important decisions away from your team.",
    bullets: [
      "Process incoming project information.",
      "Organize and connect relevant records.",
      "Identify missing information and inconsistencies.",
      "Prepare updates and actions for review.",
      "Require human approval before important changes are finalized.",
    ],
    outcome: "AI-assisted automation, with human approval built in.",
    visual: "automation",
  },
  {
    number: "04",
    tag: "PROJECT INTELLIGENCE",
    icon: ChartLine,
    title: "See what's happening across your project.",
    description:
      "BRIX brings confirmed project updates together to give teams a clearer picture of ongoing activities, actual progress, and potential issues.",
    bullets: [
      "View progress across activities and work areas.",
      "Compare planned versus actual progress.",
      "Understand daily site activity.",
      "Review delays and changes.",
      "Access connected project information without compiling it manually.",
    ],
    outcome: "A clearer view of project performance, all in one place.",
    visual: "progress",
  },
  {
    number: "05",
    tag: "MATERIAL & RISK INTELLIGENCE",
    icon: Package,
    title: "Spot shortages and risks before they become bigger problems.",
    description:
      "BRIX is designed to connect material information with project activities, helping teams identify potential shortages, delays, and operational risks.",
    bullets: [
      "Track material usage and available stock.",
      "Identify potential material shortages.",
      "Connect material requirements with project activities.",
      "Highlight potential schedule and operational risks.",
      "Bring important issues to the team's attention.",
    ],
    outcome: "Identify potential problems earlier and respond with better information.",
    visual: "materials",
  },
];

/* ---------------------------------
   VISUAL 01 — VOICE REPORTING
---------------------------------- */

function VoiceVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          Site voice update
        </span>
        <span className="rounded-full bg-copper-soft px-3 py-1 text-[10px] font-medium text-copper-dark">
          Voice input
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-copper text-white">
            <Mic className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-ink">
              Recording site update
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Daily progress · Site engineer
            </p>
          </div>
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
        </div>

        <div className="mt-5 flex h-10 items-center justify-center gap-[5px] overflow-hidden">
          {Array.from({ length:  30 }).map((_, i) => (
            <span
              key={i}
              className="brix-wave w-[3px] rounded-full bg-copper/70"
              style={{
                height: `${12 + ((i * 17 + 11) % 25)}px`,
                animationDelay: `${i * 55}ms`,
              }}
            />
          ))}
        </div>

        <p className="mt-3 text-center text-[10px] text-muted">
          Turning spoken updates into structured information
        </p>
      </div>

      <div className="flex justify-center">
        <ArrowRight className="h-4 w-4 rotate-90 text-copper" />
      </div>

      <div className="rounded-xl border border-copper/20 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-copper-dark" />
            <span className="text-xs font-semibold text-ink">
              Report draft
            </span>
          </div>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-700">
            Needs review
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            ["Labour", "18 workers"],
            ["Progress", "Floor 03"],
            ["Materials", "Concrete"],
            ["Activity", "Pouring work"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-paper p-3">
              <p className="text-[10px] text-muted">{label}</p>
              <p className="mt-1 text-xs font-semibold text-ink">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-hairline pt-3 text-[11px] font-medium text-copper-dark">
          <CheckCircle2 className="h-4 w-4" />
          Engineer reviews before confirming
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------
   VISUAL 02 — OFFLINE WORKFLOWS
---------------------------------- */

function OfflineVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          Site connectivity
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-medium text-amber-700">
          <WifiOff className="h-3 w-3" />
          Offline mode
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-copper-soft text-copper-dark">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink">
              Daily site report
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Available locally
            </p>
          </div>
          <div className="ml-auto">
            <CircleCheck className="h-5 w-5 text-green-600" />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {[
            "Labour update captured",
            "Daily progress recorded",
            "Material update saved",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs text-body">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-copper-dark" />
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-copper/20 bg-copper-soft/50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-copper-dark">
            <RefreshCw className="h-4 w-4 brix-sync" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-ink">
              Waiting to synchronize
            </p>
            <p className="mt-1 text-[11px] text-body">
              Saved updates sync when connection returns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------
   VISUAL 03 — AI AUTOMATION
---------------------------------- */

function AutomationVisual() {
  const tasks = [
    "Organize incoming site updates",
    "Check for missing information",
    "Connect related project records",
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          BRIX AI assistant
        </span>
        <span className="flex items-center gap-1.5 text-[10px] font-medium text-copper-dark">
          <span className="h-2 w-2 animate-pulse rounded-full bg-copper" />
          Processing
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-4">
        <div className="flex items-center gap-3 border-b border-hairline pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-copper">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-ink">
              Project information
            </p>
            <p className="mt-1 text-[11px] text-muted">
              AI-assisted processing
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {tasks.map((task, i) => (
            <div key={task} className="flex items-center gap-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-copper-soft text-copper-dark">
                {i === 0 ? (
                  <FileText className="h-3.5 w-3.5" />
                ) : i === 1 ? (
                  <AlertTriangle className="h-3.5 w-3.5" />
                ) : (
                  <Activity className="h-3.5 w-3.5" />
                )}
              </div>
              <p className="flex-1 text-xs text-body">{task}</p>
              <CircleCheck className="h-4 w-4 shrink-0 text-green-600" />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-copper/20 bg-copper-soft/50 p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-copper-dark" />
          <div>
            <p className="text-xs font-semibold text-ink">
              Ready for human review
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-body">
              Important changes wait for your team's approval before they're finalized.
            </p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-md bg-white px-3 py-1.5 text-[10px] font-semibold text-ink">
            Review update
          </span>
          <span className="rounded-md border border-copper/20 px-3 py-1.5 text-[10px] font-medium text-copper-dark">
            Approval required
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------
   VISUAL 04 — PROJECT INTELLIGENCE
---------------------------------- */

function ProgressVisual() {
  const activities = [
    { name: "Foundation", planned: 100, actual: 100 },
    { name: "Structure", planned: 75, actual: 62 },
    { name: "Electrical", planned: 45, actual: 38 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          Project progress
        </span>
        <span className="rounded-full bg-copper-soft px-3 py-1 text-[10px] font-medium text-copper-dark">
          Project overview
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-muted">Overall progress</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink">
              68%
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-copper/20">
            <ChartLine className="h-5 w-5 text-copper-dark" />
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {activities.map((activity) => (
            <div key={activity.name}>
              <div className="mb-2 flex justify-between text-[11px]">
                <span className="font-medium text-ink">{activity.name}</span>
                <span className="text-muted">
                  {activity.actual}% actual
                </span>
              </div>
              <div className="relative h-2 overflow-hidden rounded-full bg-hairline">
                <div
                  className="h-full rounded-full bg-copper brix-progress"
                  style={{ width: `${activity.actual}%` }}
                />
              </div>
              <div className="mt-1 text-right text-[9px] text-muted">
                Planned: {activity.planned}%
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <p className="text-xs font-semibold text-amber-900">
            Progress variance to review
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-amber-800">
            Compare reported progress with planned activities to identify areas needing attention.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------
   VISUAL 05 — MATERIAL & RISK
---------------------------------- */

function MaterialsVisual() {
  const materials = [
    { name: "Cement", stock: "Available", width: "82%", status: "good" },
    { name: "Steel", stock: "Running low", width: "28%", status: "warning" },
    { name: "Aggregate", stock: "Available", width: "65%", status: "good" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-ink">
          Material overview
        </span>
        <span className="rounded-full bg-copper-soft px-3 py-1 text-[10px] font-medium text-copper-dark">
          Stock intelligence
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-white p-5">
        <div className="flex items-center justify-between border-b border-hairline pb-4">
          <div>
            <p className="text-[11px] text-muted">Tracked materials</p>
            <p className="mt-1 text-xl font-bold text-ink">03 items</p>
          </div>
          <Package className="h-6 w-6 text-copper-dark" />
        </div>

        <div className="mt-5 space-y-5">
          {materials.map((material) => (
            <div key={material.name}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-ink">
                  {material.name}
                </span>
                <span
                  className={`text-[10px] font-medium ${
                    material.status === "warning"
                      ? "text-amber-700"
                      : "text-green-700"
                  }`}
                >
                  {material.stock}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-hairline">
                <div
                  className={`h-full rounded-full brix-progress ${
                    material.status === "warning"
                      ? "bg-amber-500"
                      : "bg-copper"
                  }`}
                  style={{ width: material.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="text-xs font-semibold text-amber-900">
              Potential material shortage
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-amber-800">
              Low stock can be highlighted alongside upcoming project requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------
   VISUAL SELECTOR
---------------------------------- */

function CapabilityVisual({ type }: { type: string }) {
  const visualMap: Record<string, React.ReactNode> = {
    voice: <VoiceVisual />,
    offline: <OfflineVisual />,
    automation: <AutomationVisual />,
    progress: <ProgressVisual />,
    materials: <MaterialsVisual />,
  };

  return (
    <div className="relative rounded-2xl border border-hairline bg-[#f8f7f4] p-4 shadow-sm sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-copper/10 blur-3xl" />
      <div className="relative">{visualMap[type]}</div>
    </div>
  );
}

/* ---------------------------------
   MAIN SECTION
---------------------------------- */

export function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="scroll-mt-16 overflow-hidden bg-white"
    >
      <style>{`
        @keyframes brix-wave {
          0%, 100% { transform: scaleY(.35); }
          50% { transform: scaleY(1); }
        }

        @keyframes brix-progress {
          from { opacity: .55; }
          to { opacity: 1; }
        }

        @keyframes brix-sync {
          to { transform: rotate(360deg); }
        }

        .brix-wave {
          animation: brix-wave .8s ease-in-out infinite;
          transform-origin: center;
        }

        .brix-progress {
          animation: brix-progress 2s ease-in-out infinite alternate;
        }

        .brix-sync {
          animation: brix-sync 3s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .brix-wave,
          .brix-progress,
          .brix-sync {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">

        {/* SECTION INTRO */}
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>Core capabilities</Eyebrow>
            <h2
              id="capabilities-heading"
              className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Built for the realities of construction.
              <span className="text-copper-dark">
                {" "}Designed to take work off your plate.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
              From capturing site updates to understanding project performance,
              BRIX brings essential construction workflows into one connected system.
            </p>
          </div>
        </Reveal>

        {/* FIVE MAIN CAPABILITIES */}
        <div className="mt-16 divide-y divide-hairline border-y border-hairline">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;

            return (
              <Reveal key={capability.number} delay={Math.min(index * 70, 210)}>
                <article className="grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-16">
                  
                  {/* COPY */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-wider text-copper-dark">
                        {capability.number}
                      </span>
                      <span className="h-px w-7 bg-copper/60" />
                      <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-muted">
                        {capability.tag}
                      </span>
                    </div>

                    <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-copper-soft text-copper-dark">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="mt-5 max-w-xl font-display text-2xl leading-tight font-bold tracking-tight text-ink sm:text-3xl">
                      {capability.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-body sm:text-base">
                      {capability.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {capability.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-body"
                        >
                          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-copper-dark" />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex items-start gap-3 border-l-[3px] border-copper pl-4">
                      <p className="text-sm font-semibold leading-relaxed text-ink">
                        {capability.outcome}
                      </p>
                    </div>
                  </div>

                  {/* VISUAL */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <CapabilityVisual type={capability.visual} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* DOCUMENT INTELLIGENCE — SUPPORTING CAPABILITY */}
        <Reveal delay={120}>
          <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-hairline bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-copper-soft text-copper-dark">
                <FileSearch className="h-6 w-6" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Eyebrow>Supporting capability</Eyebrow>
                  <span className="rounded-full border border-copper/20 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-copper-dark">
                    Document intelligence
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-ink">
                  Find answers in your construction documents.
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                  Find relevant information in drawings and specifications,
                  with answers linked to their source references and document revisions.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-xs font-semibold text-copper-dark">
              <FileText className="h-4 w-4" />
              Drawings & specifications
            </div>
          </div>
        </Reveal>

        

      </div>
    </section>
  );
}
