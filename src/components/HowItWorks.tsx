"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const steps = [
  { num: "01", title: "Read", text: "Students read a short, real African dilemma." },
  { num: "02", title: "Explore", text: "They hear from everyone affected before choosing." },
  { num: "03", title: "Vote and defend", text: "They pick a side and explain why. The class vote goes on screen." },
  { num: "04", title: "Reflect", text: "They write what changed their mind, or what made them surer." },
];

const sampleProfile = {
  title: "Analytical Thinker",
  total: 81,
  dimensions: [
    { label: "Reasoning Quality", score: 17, max: 20 },
    { label: "Evidence Use", score: 13, max: 15 },
    { label: "Systems Thinking", score: 16, max: 20 },
    { label: "Adaptability", score: 10, max: 15 },
    { label: "Reflection", score: 17, max: 20 },
    { label: "Perspective", score: 8, max: 10 },
  ],
};

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function HowItWorks() {
  const reduced = useReducedMotion();

  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal margin="-60px" className="pb-6 hairline-b mb-10">
          <p className="folio text-green mb-3">How it works</p>
          <h2
            className="font-display font-bold text-ink leading-[1.06] text-balance max-w-3xl"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            One lesson, <span className="italic font-medium">four steps.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <ol className="hairline-t">
              {steps.map((step) => (
                <li key={step.num} className="flex items-baseline gap-4 py-5 hairline-b">
                  <span className="font-display text-[24px] font-light leading-none text-terra-ink">
                    {step.num}
                  </span>
                  <p className="text-[17px] leading-[1.6] text-ink-soft">
                    <span className="font-display font-semibold text-ink text-[20px]">{step.title}.</span>{" "}
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
            <p className="text-[17px] leading-[1.6] text-ink-soft mt-6">
              <span className="font-semibold text-ink">Then a Cascade Game:</span> quick rounds
              where each choice changes what happens next.
            </p>
          </div>

          {/* What a student sees on step 01 */}
          <div className="lg:col-span-6 border border-rule bg-paper-deep p-6 md:p-8 space-y-3">
            <h3 className="font-display font-bold text-ink text-[24px] leading-tight">
              When the River Runs Dry
            </h3>
            <p className="text-[16px] text-ink-soft leading-[1.65]">
              A new dam can power 40,000 homes, but it cuts the river&apos;s flow to three
              farming towns downstream. The water board meets on Friday. What should it decide?
            </p>
          </div>
        </div>

        {/* The Khijani Index */}
        <Reveal y={28} duration={0.65} className="relative bg-green-deep mt-14 overflow-hidden">
          <div className="kente-rule" aria-hidden="true" />
          <div className="absolute inset-0 bg-noise opacity-30" aria-hidden="true" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2">
            <div className="px-8 py-12 lg:px-14 lg:py-16">
              <p className="folio text-gold mb-4">The Khijani Index</p>
              <h3
                className="font-display font-semibold text-paper leading-[1.12] text-balance mb-5"
                style={{ fontSize: "clamp(26px, 3vw, 36px)" }}
              >
                Six dimensions, scored automatically.
              </h3>
              <p className="text-paper/85 text-[16px] leading-[1.7] max-w-md">
                Every activity updates each student&apos;s 0–100 Khijani Index. Teachers see every
                student and the whole class, without marking.
              </p>
            </div>

            <div className="px-8 py-12 lg:px-14 lg:py-16 flex flex-col justify-center gap-5 lg:border-l border-paper/15">
              <div className="flex items-baseline justify-between gap-4 border-b border-paper/20 pb-4">
                <span className="font-display text-[22px] font-semibold text-paper">
                  Sample: {sampleProfile.title}
                </span>
                <span className="font-mono text-[16px] font-semibold text-gold">
                  {sampleProfile.total} / 100
                </span>
              </div>

              <div className="space-y-4">
                {sampleProfile.dimensions.map((dim, i) => {
                  const pct = Math.round((dim.score / dim.max) * 100);
                  return (
                    <div key={dim.label}>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="font-display text-[16px] text-paper/95">{dim.label}</span>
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
