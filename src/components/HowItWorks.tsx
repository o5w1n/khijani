"use client";

import { useState, useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    num: "01",
    title: "Read the Scenario",
    line: "Open a short, documented African dilemma on any classroom screen.",
    detail:
      "A hydroelectric dam powers 40,000 homes upstream while reducing dry-season river flow to three farming towns downstream.",
  },
  {
    num: "02",
    title: "Explore Stakeholders",
    line: "Inspect competing perspectives before voting opens.",
    detail:
      "Students read brief cards from Downstream Farmers, the Regional Grid Engineer, and the Water Ministry before forming a view.",
  },
  {
    num: "03",
    title: "Vote and Defend",
    line: "Cast a position, debate aloud, and write a brief reasoning defence.",
    detail:
      "Teachers project live class vote counts on screen as students explain their trade-offs and revise positions.",
  },
  {
    num: "04",
    title: "Reflect on Thinking",
    line: "Record what evidence shifted your view as the Khijani Index updates.",
    detail:
      "Each student logs what changed their mind, updating class reasoning trends automatically without manual marking.",
  },
];

const indexDimensions = [
  { label: "Reasoning Quality", score: 17, max: 20 },
  { label: "Evidence Use", score: 13, max: 15 },
  { label: "Systems Thinking", score: 16, max: 20 },
  { label: "Adaptability", score: 10, max: 15 },
  { label: "Reflection", score: 17, max: 20 },
  { label: "Perspective", score: 8, max: 10 },
];

const AFRICA_PATH =
  "M 120,25 C 158,10 205,8 250,22 L 285,42 C 294,62 296,85 294,108 L 296,132 C 298,145 298,154 294,162 L 282,185 C 268,220 253,255 238,285 L 215,328 C 198,356 178,374 155,380 L 130,378 C 108,372 88,358 70,338 L 50,308 C 36,278 30,250 34,224 L 28,200 C 20,176 16,152 22,128 C 28,106 40,88 54,72 L 68,54 C 75,40 86,28 100,22 Z";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const reduced = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = steps[activeStep];

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % steps.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + steps.length) % steps.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = steps.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActiveStep(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section id="how-it-works" className="relative bg-paper py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 320 420"
          className="absolute left-[-8%] top-[2%] h-[680px] w-auto text-green opacity-[0.08]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d={AFRICA_PATH} />
          <path d={AFRICA_PATH} transform="translate(8,8)" strokeWidth="0.75" />
        </svg>
      </div>
      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 space-y-20">
        {/* Four steps + single unboxed app preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="folio text-green mb-3">How It Works</p>
            <h2
              className="font-display font-bold text-ink leading-[1.05] mb-10"
              style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
            >
              One lesson, <span className="italic font-medium">four steps.</span>
            </h2>

            <div role="tablist" aria-label="Lesson steps" className="hairline-t">
              {steps.map((item, i) => {
                const isSelected = activeStep === i;
                return (
                  <button
                    key={item.num}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`step-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="step-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveStep(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    className={`w-full text-left py-5 hairline-b flex items-baseline gap-6 transition-colors duration-200 ${
                      isSelected ? "text-green" : "text-ink hover:text-green"
                    }`}
                  >
                    <span
                      className="font-display font-light text-terra-ink leading-[0.8] tracking-tight shrink-0"
                      style={{ fontSize: "clamp(40px, 4.5vw, 60px)" }}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span className="block font-display font-semibold text-[22px] md:text-[26px] leading-tight">
                        {item.title}
                      </span>
                      <span className="block text-[16px] text-ink-soft leading-[1.7] mt-1.5">
                        {item.line}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-16 space-y-10">
            <div
              id="step-preview-panel"
              role="tabpanel"
              aria-labelledby={`step-tab-${activeStep}`}
              className="bg-paper-deep p-7 md:p-10 space-y-5"
            >
              <p className="folio text-green">Step {current.num} — {current.title}</p>
              <h3 className="font-display font-bold text-[26px] text-ink leading-tight">
                When the River Runs Dry
              </h3>
              <p className="text-[17px] text-ink-soft leading-[1.65]">
                {current.detail}
              </p>
              <div className="pt-4 hairline-t flex items-baseline justify-between gap-4 text-[14px]">
                <span className="font-mono font-semibold text-green uppercase tracking-[0.08em]">
                  Class Code KH-1042
                </span>
                <span className="italic text-ink-faint">About 40 minutes</span>
              </div>
            </div>

            {/* Cascade Games: strictly one sentence */}
            <div className="pt-6 hairline-t space-y-2">
              <p className="folio text-terra-ink">Cascade Games</p>
              <p className="font-display text-[21px] text-ink leading-[1.45]">
                Alongside conundrums, students play branching Cascade Games where one choice triggers real downstream trade-offs across three turns.
              </p>
            </div>
          </div>
        </div>

        {/* Khijani Index: one sample profile, no compare toggle */}
        <Reveal
          y={24}
          duration={0.65}
          className="relative bg-green-deep text-paper p-8 md:p-14 overflow-hidden"
        >
          <div className="kente-rule absolute top-0 left-0 right-0" aria-hidden="true" />
          <div className="absolute inset-0 bg-noise opacity-25" aria-hidden="true" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="folio text-gold">The Khijani Index</p>
              <h3
                className="font-display font-semibold text-paper leading-[1.15]"
                style={{ fontSize: "clamp(26px, 3vw, 36px)" }}
              >
                Six dimensions of reasoning growth.
              </h3>
              <p className="text-[16px] text-paper/85 leading-[1.65]">
                Illustrative profile — Analytical Thinker (81 / 100), updated automatically after each session.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 lg:border-l border-paper/20 lg:pl-12">
              {indexDimensions.map((dim, i) => {
                const pct = Math.round((dim.score / dim.max) * 100);
                return (
                  <div key={dim.label}>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="font-display text-[16px] text-paper/95 italic">{dim.label}</span>
                      <span className="folio text-gold tabular-nums">
                        {dim.score} / {dim.max}
                      </span>
                    </div>
                    <div
                      className="h-[3px] bg-paper/15 overflow-hidden"
                      role="progressbar"
                      aria-label={dim.label}
                      aria-valuenow={dim.score}
                      aria-valuemin={0}
                      aria-valuemax={dim.max}
                    >
                      <motion.div
                        data-motion-bar=""
                        style={{ "--bar-fill": `${pct}%` } as CSSProperties}
                        initial={reduced ? { width: `${pct}%` } : { width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                        className="h-full bg-gold"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
