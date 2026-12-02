
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Building2,
  HardHat,
  Play,
  Ruler,
  Sparkles,
  WifiOff,
  X,
  Hammer,
} from "lucide-react";
import { ButtonLink } from "./ui/button";

/* Floating icon bubbles placed on the outer orbit ring.
   x / y are percentages of the orbit container. */
const orbitNodes = [
  { Icon: HardHat, x: 79.8, y: 14.5, delay: "0s" },
  { Icon: Ruler, x: 6.5, y: 65.8, delay: "-1.5s" },
  { Icon: Building2, x: 94.7, y: 38, delay: "-3s" },
  { Icon: Hammer, x: 23.4, y: 87.9, delay: "-4.5s" },
  { Icon: Sparkles, x: 50, y: 3.7, delay: "-2.2s" },
];

export function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!videoOpen) return;

    const video = modalVideoRef.current;

    video?.play().catch(() => {
      // Playback can be started manually if autoplay is blocked.
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      video?.pause();
    };
  }, [videoOpen]);

  return (
    <section
      id="home"
      className="relative isolate min-h-[640px] overflow-hidden bg-[#171B1E]"
    >
      {/* Background Wallpaper */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/mirror-brix-wallpaper.png')",
        }}
        aria-hidden="true"
      />

      {/* Graphite Overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            linear-gradient(
              110deg,
              rgba(20, 25, 29, 0.76) 0%,
              rgba(20, 25, 29, 0.72) 50%,
              rgba(20, 25, 29, 0.80) 100%
            )
          `,
        }}
        aria-hidden="true"
      />

      {/* Additional Contrast */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 10%, rgba(15,19,22,0.25) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero Layout */}
      <div className="brix-hero-animation relative mx-auto flex min-h-[640px] max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:min-h-[640px] lg:px-12 lg:pb-16 lg:pt-24">
        <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          {/* LEFT: Heading + CTA */}
          <div className="hero-left w-full text-center lg:text-left">
            <div className="overflow-hidden py-2">
              <h1 className="hero-heading hero-heading-one mx-auto max-w-4xl font-sans text-[clamp(3.15rem,10.5vw,5.8rem)] font-black leading-[0.98] tracking-[-0.055em] text-white lg:mx-0 lg:text-[clamp(3rem,6.5vw,6rem)] lg:leading-[1.02]">
                Construction Management.
              </h1>
            </div>

            <div className="overflow-hidden py-2">
              <span className="hero-heading hero-heading-two mx-auto block max-w-4xl font-sans text-[clamp(2.9rem,9.8vw,5.3rem)] font-black leading-[1] tracking-[-0.055em] text-[#E6A071] lg:mx-0 lg:text-[clamp(2.8rem,6vw,5.5rem)] lg:leading-[1.04]">
                Without the Complexity.
              </span>
            </div>

            {/* CTA */}
            <div className="hero-buttons mt-6 flex justify-center lg:mt-4 lg:justify-start">
              <ButtonLink href="#partners" variant="primary">
                Become a Founding Design Partner
                <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          {/* RIGHT: Orbit Video Frame */}
          <div className="hero-right flex w-full justify-center lg:justify-end">
            <div className="hero-orbit relative aspect-square w-full max-w-[540px]">

              {/* Orbit rings + dotted arrows */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 540 540"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="brix-arrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                  >
                    <path
                      d="M 0 0 L 10 5 L 0 10"
                      fill="none"
                      stroke="#E6A071"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </marker>
                </defs>

                {/* Outer ring */}
                <circle
                  className="hero-ring-flow"
                  cx="270"
                  cy="270"
                  r="250"
                  stroke="#E6A071"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                  strokeDasharray="3 9"
                  strokeLinecap="round"
                />

                {/* Inner ring */}
                <circle
                  className="hero-ring-flow-reverse"
                  cx="270"
                  cy="270"
                  r="200"
                  stroke="#FFFFFF"
                  strokeOpacity="0.18"
                  strokeWidth="1.2"
                  strokeDasharray="2 8"
                  strokeLinecap="round"
                />

                {/* Dotted arrows */}
                <path
                  d="M 70 138 C 100 90, 160 55, 222 62"
                  stroke="#E6A071"
                  strokeOpacity="0.75"
                  strokeWidth="1.6"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                  markerEnd="url(#brix-arrow)"
                />

                <path
                  d="M 395 502 C 365 526, 325 526, 288 513"
                  stroke="#E6A071"
                  strokeOpacity="0.75"
                  strokeWidth="1.6"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                  markerEnd="url(#brix-arrow)"
                />
              </svg>

              {/* Copper gradient disc behind the video */}
              <div
                className="hero-disc absolute inset-[15%] rounded-full bg-gradient-to-br from-[#E6A071] via-[#C4764A] to-[#8F4A28]"
                aria-hidden="true"
              />

              {/* Circular video preview */}
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label="Play BRIX introduction video"
                className="hero-video-preview group absolute inset-[19%] overflow-hidden rounded-full border-[2.8px] border-[#171B1E] bg-[#20272B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A071] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171B1E]"
              >
                <video
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  src="/video-compressed.mp4"
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  tabIndex={-1}
                  aria-hidden="true"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#111619]/70 via-transparent to-[#171B1E]/10" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="hero-play-button relative flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-[#C4764A] text-white shadow-[0_0_35px_rgba(196,118,74,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D58A5E] sm:h-20 sm:w-20">
                    <span className="hero-play-ring absolute inset-[-10px] rounded-full border border-[#E6A071]/70" />
                    <Play className="relative ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" />
                  </span>
                </div>

                {/* Label */}
                <div className="absolute bottom-[9%] left-0 right-0 flex items-center justify-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E6A071] shadow-[0_0_12px_rgba(230,160,113,0.9)]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-xs">
                    Introducing BRIX
                  </span>
                </div>
              </button>

              {/* Orbit icon bubbles */}
              {orbitNodes.map(({ Icon, x, y, delay }, i) => (
                <span
                  key={i}
                  className="hero-float absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6A071]/50 bg-[#1D2428]/90 text-[#E6A071] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:h-12 sm:w-12"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animationDelay: delay,
                  }}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
              ))}

              {/* Floating card: offline-first */}
              <div
                className="hero-float hero-offline-card absolute left-[-1%] top-[30%] flex items-center gap-2 rounded-xl border border-white/15 bg-[#1D2428]/95 px-2.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-md sm:left-[-6%] sm:gap-3 sm:px-4 sm:py-3"
                style={{ animationDelay: "-2s" }}
                aria-hidden="true"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C4764A] text-white sm:h-10 sm:w-10">
                  <WifiOff className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <div className="leading-tight">
                  <p className="text-xs font-bold text-white sm:text-base">
                    Offline-first
                  </p>
                  <p className="text-[9px] text-white/65 sm:text-xs">
                    Works on any site
                  </p>
                </div>
              </div>

              {/* Floating card: site teams */}
              <div
                className="hero-float hero-team-card absolute bottom-[10%] right-[-1%] rounded-xl border border-white/15 bg-[#1D2428]/95 px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-md sm:right-[-4%] sm:px-4 sm:py-3"
                style={{ animationDelay: "-4s" }}
                aria-hidden="true"
              >
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-[11px]">
                  Site Teams
                </p>

                <div className="mt-2 flex -space-x-2">
                  {[
                    { t: "PM", c: "bg-[#C4764A]" },
                    { t: "SE", c: "bg-[#E6A071] text-[#171B1E]" },
                    { t: "QS", c: "bg-[#5B6A73]" },
                    { t: "+", c: "bg-[#2B343A]" },
                  ].map((a) => (
                    <span
                      key={a.t}
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#1D2428] text-[9px] font-bold text-white sm:h-8 sm:w-8 sm:text-[10px] ${a.c}`}
                    >
                      {a.t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VIDEO POPUP MODAL */}
      {videoOpen &&
        mounted &&
        createPortal(
          <div
            className="hero-video-modal fixed inset-0 z-[9999] flex items-center justify-center bg-[#090C0E]/90 p-4 backdrop-blur-md sm:p-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setVideoOpen(false);
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-label="BRIX introduction video"
          >
            <div className="relative w-full max-w-5xl">

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:rotate-90 hover:bg-[#C4764A]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Video Container */}
              <div className="overflow-hidden rounded-2xl border border-[#E6A071]/40 bg-[#171B1E] shadow-[0_0_70px_rgba(196,118,74,0.18)] sm:rounded-[24px]">
                <video
                  ref={modalVideoRef}
                  className="block max-h-[80vh] w-full bg-black object-contain"
                  src="/video-compressed.mp4"
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                >
                  Your browser does not support the video element.
                </video>
              </div>

              <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                BRIX · Construction Intelligence
              </p>
            </div>
          </div>,
          document.body
        )}

      <style>{`
        /* Heading */

        .hero-heading {
          display: block;
          opacity: 0;
          transform: translateY(110%);
          text-shadow: 0 2px 8px rgba(0,0,0,0.25);
          filter: none;
          box-shadow: none;
          background: transparent;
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

        /* Right Side Entrance */

        .hero-right {
          opacity: 0;
          transform: translateY(18px);
          animation: brix-right-enter 0.9s ease-out 0.8s forwards;
        }

        @keyframes brix-right-enter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Orbit Frame */

        .hero-orbit {
          isolation: isolate;
        }

        .hero-ring-flow {
          animation: brix-ring-flow 40s linear infinite;
        }

        .hero-ring-flow-reverse {
          animation: brix-ring-flow 50s linear infinite reverse;
        }

        @keyframes brix-ring-flow {
          to {
            stroke-dashoffset: -240;
          }
        }

        .hero-disc {
          box-shadow:
            0 0 60px rgba(196,118,74,0.35),
            inset 0 0 40px rgba(0,0,0,0.15);
        }

        .hero-video-preview {
          box-shadow:
            0 30px 60px rgba(0,0,0,0.55),
            0 12px 24px rgba(0,0,0,0.4),
            0 0 0 1px rgba(230,160,113,0.25);
          transition: transform 0.5s ease, box-shadow 0.5s ease;
        }

        .hero-video-preview:hover {
          transform: scale(1.03);
          box-shadow:
            0 38px 75px rgba(0,0,0,0.6),
            0 16px 30px rgba(0,0,0,0.45),
            0 0 0 1px rgba(230,160,113,0.35);
        }

        /* Floating bubbles & cards */

        .hero-float {
          animation: brix-float 6s ease-in-out infinite;
        }

        @keyframes brix-float {
          0%, 100% {
            margin-top: 0;
          }
          50% {
            margin-top: -10px;
          }
        }

        /* Play Button Animation */

        .hero-play-button {
          animation: brix-play-pulse 2.8s ease-in-out infinite;
        }

        .hero-play-ring {
          animation: brix-ring-pulse 2.8s ease-out infinite;
        }

        @keyframes brix-play-pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(196,118,74,0.35);
          }
          50% {
            box-shadow: 0 0 0 14px rgba(196,118,74,0);
          }
        }

        @keyframes brix-ring-pulse {
          0% {
            transform: scale(0.92);
            opacity: 0.8;
          }
          75%, 100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        /* CTA */

        .hero-buttons {
          opacity: 0;
          transform: translateY(12px);
          animation: brix-buttons-enter 0.8s ease-out 1.2s forwards;
        }

        @keyframes brix-buttons-enter {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-buttons a {
          border-radius: 9999px !important;
        }

        /* Modal */

        .hero-video-modal {
          animation: brix-modal-enter 0.3s ease-out both;
        }

        @keyframes brix-modal-enter {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Tablet */

        @media (max-width: 1023px) {
          .hero-left {
            max-width: 850px;
            margin-inline: auto;
          }

          .hero-orbit {
            max-width: 480px;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .brix-hero-animation {
            min-height: auto;
            padding-top: 105px;
            padding-bottom: 55px;
          }

          .hero-left {
            width: 100%;
            text-align: center;
          }

          .hero-heading {
            letter-spacing: -0.045em;
          }

          .hero-heading-one {
            max-width: 100%;
          }

          .hero-heading-two {
            max-width: 100%;
          }

          .hero-buttons {
            width: 100%;
            justify-content: center;
            margin-top: 22px;
          }

          .hero-buttons a {
            max-width: 100%;
            justify-content: center;
            text-align: center;
            white-space: normal;
          }

          .hero-right {
            width: 100%;
            justify-content: center;
          }

          .hero-orbit {
            width: min(100%, 420px);
            max-width: 420px;
          }

          .hero-offline-card {
            left: -1%;
          }

          .hero-team-card {
            right: -1%;
          }
        }

        /* Very Small Phones */

        @media (max-width: 380px) {
          .brix-hero-animation {
            padding-inline: 14px;
            padding-top: 95px;
          }

          .hero-heading-one {
            font-size: clamp(2.8rem, 12vw, 3.3rem);
          }

          .hero-heading-two {
            font-size: clamp(2.55rem, 11vw, 3rem);
          }

          .hero-orbit {
            width: 100%;
          }

          .hero-offline-card {
            left: 0;
            transform: scale(0.88);
            transform-origin: left center;
          }

          .hero-team-card {
            right: 0;
            transform: scale(0.88);
            transform-origin: right center;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .brix-hero-animation *,
          .hero-video-modal *,
          .brix-hero-animation *::before,
          .brix-hero-animation *::after {
            animation: none !important;
            transition: none !important;
          }

          .hero-heading,
          .hero-right,
          .hero-buttons {
            opacity: 1 !important;
            transform: none !important;
            clip-path: none !important;
          }
        }
      `}</style>
    </section>
  );
}
