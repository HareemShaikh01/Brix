"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "Why build another construction management platform when so many already exist?",
    answer:
      "We believe the opportunity isn't necessarily to add more functionality. It's to make essential construction workflows easier to use. BRIX is being designed around simplicity, minimal input, and intelligent automation.",
  },
  {
    question: "Is BRIX a replacement for Procore or Autodesk Build?",
    answer:
      "BRIX has a more focused approach to construction site intelligence. Whether it complements or replaces existing tools will depend on each company's workflow and requirements.",
  },
  {
    question: "Does BRIX automate everything?",
    answer:
      "No. BRIX aims to automate repetitive information processing while keeping engineers in control of important decisions and final record confirmation.",
  },
  {
    question: "Will teams need extensive training?",
    answer:
      "Our goal is to make BRIX intuitive enough for straightforward adoption, with minimal training and configuration. This is something we'll validate with design partners.",
  },
  {
    question: "Will BRIX work offline?",
    answer:
      "Offline-first functionality is part of the planned architecture, including on-device speech and AI processing for essential workflows.",
  },
  {
    question: "Is BRIX available yet?",
    answer:
      "BRIX is currently in development and product validation. We're inviting construction companies to help shape the product before its wider release.",
  },
  {
    question: "How can my company participate?",
    answer:
      "Apply to our Founding Design Partner Program. We'll contact selected companies to discuss their workflows and potential collaboration.",
  },
  {
    question: "What will BRIX cost?",
    answer:
      "Pricing is still being evaluated. We're focusing on understanding customer needs and validating the product before finalizing pricing.",
  },
  {
    question: "What do Founding Design Partners receive?",
    answer:
      "Selected partners will have the opportunity to contribute feedback throughout development and receive complimentary access to the initial product experience when it becomes available.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-16">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <h2
          id="faq-heading"
          className="text-center font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          Frequently asked <span className="text-ink2">questions</span>
        </h2>

        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-ink transition-colors hover:text-copper-dark"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    open
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm leading-relaxed text-body">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
