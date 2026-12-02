"use client";

import { useState, useRef } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

interface Phase {
  num: string;
  title: string;
  surface: string;
  description: string;
  previewHeading: string;
  previewBody: string;
  previewItems: { label: string; detail: string }[];
}

const phases: Phase[] = [
  {
    num: "01",
    title: "Read the Scenario",
    surface: "Student App — Scenario View",
    description:
      "Students open a short, documented African dilemma — such as an upstream dam threatening downstream farmland, or a lithium deposit under community land. No prior textbook chapter is needed.",
    previewHeading: "When the River Runs Dry",
    previewBody:
      "A new hydroelectric dam can power 40,000 homes in the northern district, but it reduces dry-season river flow to three farming towns downstream. The regional water board meets this Friday.",
    previewItems: [
      { label: "Reading time", detail: "3 minutes on classroom devices" },
      { label: "Class entry", detail: "Code KH-1042 + first name only" },
    ],
  },
  {
    num: "02",
    title: "Explore Stakeholders",
    surface: "Student App — Stakeholder Drawer",
    description:
      "Before voting unlocks, students open cards showing the needs and constraints of each group involved. They examine competing evidence instead of rushing to a snap opinion.",
    previewHeading: "Three Competing Perspectives",
    previewBody:
      "Students read each stakeholder brief before casting an initial position:",
    previewItems: [
      {
        label: "Downstream Farmers",
        detail: "Three dry-season harvests depend on predictable river flow.",
      },
      {
        label: "Regional Grid Engineer",
        detail: "Hospital and clinic blackouts fall 60% once turbines run.",
      },
      {
        label: "Water Ministry",
        detail: "Must balance national power targets against rural livelihoods.",
      },
    ],
  },
  {
    num: "03",
    title: "Vote and Defend",
    surface: "Teacher Portal — Live Projection",
    description:
      "Students choose a position and write a short timed defence explaining their reasoning. Teachers project the live vote distribution on screen and invite students to debate.",
    previewHeading: "Class Vote and Written Reasoning",
    previewBody:
      "Changing positions after hearing classmates is normal and tracked as adaptability:",
    previewItems: [
      { label: "Share water quota", detail: "64% of class (6 students switched after debate)" },
      { label: "Prioritise full dam flow", detail: "36% of class (citing clinic power stability)" },
    ],
  },
  {
    num: "04",
    title: "Reflect on Thinking",
    surface: "Student App — Guided Reflection",
    description:
      "At the close of the lesson, students write down what evidence changed or strengthened their view, then carry those habits into short Cascade Games.",
    previewHeading: "End-of-Session Reflection Prompt",
    previewBody:
      "Which stakeholder constraint made your final decision hardest, and what trade-off did you accept?",
    previewItems: [
      { label: "Student log", detail: "Saved automatically to the 6-dimension Khijani Index" },
      { label: "Teacher report", detail: "Class trends ready immediately without manual marking" },
    ],
  },
];

const cascadeSteps = [
  {
    step: "Decision 01",
    title: "Allocate the town solar budget",
    detail: "Students choose between wiring the health clinic first or powering evening market stalls.",
  },
  {
    step: "Consequence",
    title: "Immediate ripple effects appear",
    detail: "Clinic uptime rises, but market traders lose evening hours — forcing a second decision.",
  },
  {
    step: "Decision 02",
    title: "Set tariffs or take a battery loan",
    detail: "Students weigh household affordability against long-term maintenance and municipal debt.",
  },
];

interface IndexProfile {
  key: "analytical" | "adaptive";
  buttonLabel: string;
  profileTitle: string;
  studentLabel: string;
  total: number;
  summary: string;
  dimensions: { label: string; score: number; max: number }[];
}

const indexProfiles: IndexProfile[] = [
  {
    key: "analytical",
    buttonLabel: "Sample A: Analytical Thinker (81/100)",
    profileTitle: "Analytical Thinker",
    studentLabel: "Sample student profile — illustrative Form 2 pilot scoring",
    total: 81,
    summary:
      "Cites stakeholder trade-offs explicitly and writes structured evidence-backed defences.",
    dimensions: [
      { label: "Reasoning Quality", score: 17, max: 20 },
      { label: "Evidence Use", score: 13, max: 15 },
      { label: "Systems Thinking", score: 16, max: 20 },
      { label: "Adaptability", score: 10, max: 15 },
      { label: "Reflection", score: 17, max: 20 },
      { label: "Perspective", score: 8, max: 10 },
    ],
  },
  {
    key: "adaptive",
    buttonLabel: "Sample B: Adaptive Problem Solver (76/100)",
    profileTitle: "Adaptive Problem Solver",
    studentLabel: "Sample student profile — illustrative Form 2 pilot scoring",
    total: 76,
    summary:
      "Revisited three opposing stakeholder briefs and revised their vote mid-session after weighing downstream farm impact.",
    dimensions: [
      { label: "Reasoning Quality", score: 14, max: 20 },
      { label: "Evidence Use", score: 11, max: 15 },
      { label: "Systems Thinking", score: 15, max: 20 },
      { label: "Adaptability", score: 14, max: 15 },
      { label: "Reflection", score: 13, max: 20 },
      { label: "Perspective", score: 9, max: 10 },
    ],
  },
];

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function HowItWorks() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeProfileKey, setActiveProfileKey] = useState<"analytical" | "adaptive">("analytical");
  const reduced = useReducedMotion();
  const phaseTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const phase = phases[activePhase];
  const profile = indexProfiles.find((p) => p.key === activeProfileKey) ?? indexProfiles[0];

  function handlePhaseKeyDown(e: React.KeyboardEvent, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % phases.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + phases.length) % phases.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = phases.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setActivePhase(nextIdx);
      phaseTabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <Reveal
          margin="-60px"
          className="flex flex-wrap items-end justify-between gap-6 pb-6 hairline-b mb-10"
        >
          <div>
            <p className="folio text-green mb-3">How It Works</p>
            <h2
              className="font-display font-bold text-ink leading-[1.06] text-balance max-w-3xl"
              style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
            >
              Two classroom activities built for a{" "}
              <span className="italic font-medium">single lesson period.</span>
            </h2>
          </div>
          <span className="folio text-ink-faint shrink-0 pb-1">
            25–45 min per session — No prep required
          </span>
        </Reveal>

        {/* Part A: Interactive 4-phase conundrum walkthrough */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="folio text-ink-faint mb-4">Activity 01 — Classroom Conundrums</p>
            <div role="tablist" aria-label="Classroom conundrum phases" className="hairline-t">
              {phases.map((item, i) => {
                const isSelected = activePhase === i;
                return (
                  <button
                    key={item.num}
                    ref={(el) => {
                      phaseTabRefs.current[i] = el;
                    }}
                    id={`phase-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="phase-preview-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActivePhase(i)}
                    onKeyDown={(e) => handlePhaseKeyDown(e, i)}
                    className={`w-full text-left py-5 px-4 hairline-b transition-colors duration-200 border-l-2 ${
                      isSelected
                        ? "bg-paper-deep border-l-green"
                        : "border-l-transparent hover:bg-paper-deep/60"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-display text-[24px] font-light leading-none ${
                            isSelected ? "text-green" : "text-terra-ink"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="font-display font-semibold text-ink text-[20px] md:text-[22px] leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <span className="folio text-ink-faint shrink-0">
                        {isSelected ? "Viewing" : "Inspect"}
                      </span>
                    </div>
                    <p className="text-ink-soft text-[16px] leading-[1.65] mt-2 pl-9">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live product phase preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div
              id="phase-preview-panel"
              role="tabpanel"
              aria-labelledby={`phase-tab-${activePhase}`}
              className="border border-rule bg-paper-deep p-6 md:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 hairline-b">
                <span className="folio text-green">{phase.surface}</span>
                <span className="folio text-ink-faint">Phase {phase.num} of 04</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display font-bold text-ink text-[24px] leading-tight">
                  {phase.previewHeading}
                </h3>
                <p className="text-[16px] text-ink-soft leading-[1.65]">
                  {phase.previewBody}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                {phase.previewItems.map((entry) => (
                  <div
                    key={entry.label}
                    className="bg-paper border border-rule p-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4"
                  >
                    <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.06em] text-ink shrink-0">
                      {entry.label}
                    </span>
                    <span className="text-[15px] text-ink-soft leading-snug sm:text-right">
                      {entry.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Dedicated Cascade Games explanation */}
        <Reveal
          margin="-40px"
          className="hairline-t pt-12 mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="folio text-terra-ink">Activity 02 — Cascade Games</p>
            <h3
              className="font-display font-bold text-ink leading-[1.1] text-balance"
              style={{ fontSize: "clamp(24px, 3vw, 34px)" }}
            >
              Short decision chains showing how one choice creates new trade-offs.
            </h3>
            <p className="text-[16px] text-ink-soft leading-[1.65]">
              Alongside classroom conundrums, students play Cascade Games — fast
              branching rounds where every choice shifts community resources,
              public trust, and future options across three turns.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 border border-rule divide-y md:divide-y-0 md:divide-x divide-[rgba(24,28,24,0.16)] bg-paper-deep">
            {cascadeSteps.map((c) => (
              <div key={c.step} className="p-5 space-y-2">
                <p className="folio text-green">{c.step}</p>
                <p className="font-display font-semibold text-[18px] text-ink leading-snug">
                  {c.title}
                </p>
                <p className="text-[15px] text-ink-soft leading-[1.6]">
                  {c.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Part C: Honest, interactive Khijani Index panel */}
        <Reveal
          y={28}
          duration={0.65}
          className="relative bg-green-deep mt-14 overflow-hidden"
        >
          <div className="kente-rule" aria-hidden="true" />
          <div className="absolute inset-0 bg-noise opacity-30" aria-hidden="true" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2">
            {/* Left: explanation + interactive sample switcher */}
            <div className="px-8 py-12 lg:px-14 lg:py-16 flex flex-col justify-between gap-8">
              <div>
                <p className="folio text-gold mb-4">The Khijani Index</p>
                <h3
                  className="font-display font-semibold text-paper leading-[1.12] text-balance mb-5"
                  style={{ fontSize: "clamp(26px, 3vw, 36px)" }}
                >
                  Six transparent dimensions that score student reasoning.
                </h3>
                <p className="text-paper/85 text-[16px] leading-[1.7] max-w-md mb-6">
                  Every conundrum and Cascade Game updates a student&apos;s 0–100
                  Khijani Index automatically. Teachers see individual reasoning
                  profiles and class-wide trends without manual grading.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-paper/20">
                <p className="folio text-gold">Compare Sample Student Profiles</p>
                <div className="flex flex-wrap gap-2">
                  {indexProfiles.map((item) => {
                    const isActive = item.key === activeProfileKey;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setActiveProfileKey(item.key)}
                        aria-pressed={isActive}
                        className={`btn-press min-h-[40px] px-3.5 py-2 border font-mono text-[12px] font-semibold uppercase tracking-[0.06em] ${
                          isActive
                            ? "bg-gold text-ink border-gold"
                            : "border-paper/45 text-paper hover:border-paper"
                        }`}
                      >
                        {item.buttonLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: transparent sample profile + exact numeric progressbars */}
            <div className="px-8 py-12 lg:px-14 lg:py-16 flex flex-col justify-center gap-5 lg:border-l border-paper/15">
              <div className="border-b border-paper/20 pb-4 space-y-1.5">
                <p className="folio text-paper/75">{profile.studentLabel}</p>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[22px] font-semibold text-paper">
                    {profile.profileTitle}
                  </span>
                  <span className="font-mono text-[16px] font-semibold text-gold">
                    {profile.total} / 100
                  </span>
                </div>
                <p className="text-[14px] text-paper/80 leading-relaxed">
                  {profile.summary}
                </p>
              </div>

              <div className="space-y-4">
                {profile.dimensions.map((dim, i) => {
                  const pct = Math.round((dim.score / dim.max) * 100);
                  return (
                    <div key={dim.label}>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="font-display text-[16px] text-paper/95">
                          {dim.label}
                        </span>
                        <span className="font-mono text-[13px] font-semibold text-gold tabular-nums">
                          {dim.score} / {dim.max}
                        </span>
                      </div>
                      <div
                        className="h-[4px] bg-paper/15 overflow-hidden"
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
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.55, delay: i * 0.04, ease: EASE }}
                          className="h-full bg-gold"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
