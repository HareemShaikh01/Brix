
"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { ButtonLink } from "./ui/button";

const buildingLines = [
  "M36 365V295",
  "M36 295H92",
  "M92 295V365",
  "M36 365H132",
  "M92 325H132V365",
  "M52 309H76",
  "M52 327H76",
  "M52 345H76",
];

const craneLines = [
  "M604 250V120",
  "M560 150L604 120",
  "M604 120H648",
  "M626 120V92",
  "M626 92L618 80",
  "M626 92L634 80",
  "M560 150H648",
  "M604 250H648",
  "M604 130L648 250",
  "M604 190L648 250",
];

export function Hero() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="home"
      className="relative isolate min-h-[720px] overflow-hidden bg-white"
    >
      <div
        key={replayKey}
        className="brix-hero-animation relative mx-auto flex min-h-[720px] max-w-7xl flex-col items-center px-5 pb-20 pt-28 text-center sm:px-8 sm:pt-36 lg:px-10 lg:pt-44"
      >
        {/* Background grid */}
        <svg
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
          viewBox="0 0 680 640"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="brix-blueprint-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M28 0H0V28"
                fill="none"
                stroke="#26313B"
                strokeWidth="0.5"
                opacity="0.07"
              />
            </pattern>
          </defs>

          <rect
            className="hero-grid"
            width="680"
            height="640"
            fill="url(#brix-blueprint-grid)"
          />
        </svg>

        {/* Architectural illustrations */}
        <svg
          className="pointer-events-none absolute inset-0 -z-0 h-full w-full"
          viewBox="0 0 680 640"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {/* LEFT: BUILDING */}
          <g>
            {buildingLines.map((line, index) => (
              <path
                key={`building-${index}`}
                d={line}
                className="blueprint-line"
                style={{
                  animationDelay: `${index * 0.12}s`,
                }}
              />
            ))}
          </g>

          {/* RIGHT: CRANE */}
          <g>
            {craneLines.map((line, index) => (
              <path
                key={`crane-${index}`}
                d={line}
                className="blueprint-line"
                style={{
                  animationDelay: `${1 + index * 0.12}s`,
                }}
              />
            ))}
          </g>
        </svg>

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-5xl">

          <div className="overflow-hidden py-1">
            <h1 className="hero-heading hero-heading-one font-display text-4xl font-extrabold leading-[1.12] tracking-[-0.035em] text-ink sm:text-5xl lg:text-7xl">
              Construction Management.
            </h1>
          </div>

          <div className="overflow-hidden py-1">
            <span className="hero-heading hero-heading-two block font-display text-4xl font-extrabold leading-[1.12] tracking-[-0.035em] text-copper sm:text-5xl lg:text-7xl">
              Without the Complexity.
            </span>
          </div>

          {/* Description */}
          <p className="hero-description mx-auto mt-7 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            Managing a construction project is already a full-time job. Managing the software shouldn't be.
            <br />
            BRIX helps construction teams manage site reporting, project progress, materials, and risks with less manual work, and intelligent automation.
          </p>

          {/* Buttons */}
          <div className="hero-buttons mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <div className="hero-primary-vibrate">
              <ButtonLink href="#partners" variant="primary">
                Become a Founding Design Partner
                <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>

            <ButtonLink href="#approach" variant="secondary">
              Explore BRIX
            </ButtonLink>

          </div>
        </div>

       
      </div>


      <style>{`

        .brix-hero-animation {
          --hero-copper: #C4764A;
        }

        /* Background grid */

        .hero-grid {
          opacity: 0;
          animation: brix-fade 1.2s ease-out 0.1s forwards;
        }

        @keyframes brix-fade {
          to { opacity: 1; }
        }

        /* ACTUAL SOLID LINE DRAWING */

        .blueprint-line {
          fill: none;
          stroke: var(--hero-copper);
          stroke-width: 1.2;
          stroke-linecap: round;
          stroke-linejoin: round;

          /*
            Large dash length ensures a continuous stroke,
            NOT tiny dots or dotted lines.
          */
          stroke-dasharray: 500;
          stroke-dashoffset: 500;

          opacity: 0.55;

          animation: blueprint-line-cycle 6s ease-in-out infinite;
        }

        /*
          Each path gets a staggered start.
          The stroke draws, stays visible, then erases.
        */

        @keyframes blueprint-line-cycle {
          0% {
            stroke-dashoffset: 500;
          }

          5% {
            stroke-dashoffset: 500;
          }

          28% {
            stroke-dashoffset: 0;
          }

          55% {
            stroke-dashoffset: 0;
          }

          78% {
            stroke-dashoffset: 500;
          }

          100% {
            stroke-dashoffset: 500;
          }
        }

        /* Heading entrance */

        .hero-heading {
          display: block;
          transform: translateY(110%);
          opacity: 0;
        }

        .hero-heading-one {
          animation: brix-rise 0.8s cubic-bezier(.2,.8,.2,1) 0.2s forwards;
        }

        .hero-heading-two {
          clip-path: inset(0 100% 0 0);
          animation:
            brix-rise 0.8s cubic-bezier(.2,.8,.2,1) 0.4s forwards,
            brix-wipe 1s ease-out 0.55s forwards;
        }

        @keyframes brix-rise {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes brix-wipe {
          to {
            clip-path: inset(0 0 0 0);
          }
        }

        /* Description */

        .hero-description {
          opacity: 0;
          transform: translateY(8px);
          animation: brix-rise 0.7s ease-out 1s forwards;
        }

        /* Buttons */

        .hero-buttons {
          opacity: 0;
          transform: translateY(8px);
          animation: brix-rise 0.7s ease-out 1.2s forwards;
        }

        /* CTA vibration */

        .hero-primary-vibrate {
          position: relative;
          display: inline-block;
          transform-origin: center;
          animation: brix-button-vibrate 5s ease-in-out 3s infinite;
        }

        @keyframes brix-button-vibrate {
          0%, 88%, 100% {
            transform: translateX(0) rotate(0);
          }

          90% {
            transform: translateX(-2px) rotate(-0.6deg);
          }

          92% {
            transform: translateX(2px) rotate(0.6deg);
          }

          94% {
            transform: translateX(-2px) rotate(-0.5deg);
          }

          96% {
            transform: translateX(2px) rotate(0.5deg);
          }

          98% {
            transform: translateX(-1px) rotate(0);
          }
        }

        /* Notification */

        .hero-notification {
          opacity: 0;
          transform: scale(.85) translateY(10px);
          animation: brix-pop 0.6s cubic-bezier(.3,1.6,.5,1) 2.3s forwards;
        }

        @keyframes brix-pop {
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .hero-notification {
            position: relative;
            right: auto;
            bottom: auto;
            margin: 60px auto 0;
          }

          .blueprint-line {
            opacity: 0.25;
          }
        }

        /* Reduced motion */

        @media (prefers-reduced-motion: reduce) {
          .brix-hero-animation *,
          .brix-hero-animation *::before,
          .brix-hero-animation *::after {
            animation: none !important;
            transition: none !important;
          }

          .hero-grid {
            opacity: 1 !important;
          }

          .blueprint-line {
            stroke-dashoffset: 0 !important;
          }

          .hero-heading,
          .hero-description,
          .hero-buttons,
          .hero-notification {
            opacity: 1 !important;
            transform: none !important;
            clip-path: none !important;
          }
        }

      `}</style>
    </section>
  );
}
