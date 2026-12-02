"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

type Level = "Beginner" | "Medium" | "Advanced";

interface Conundrum {
  num: string;
  title: string;
  domain: string;
  level: Level;
  teaser: string;
}

const conundrums: Conundrum[] = [
  {
    num: "01",
    title: "When the River Runs Dry",
    domain: "Climate & Food Security",
    level: "Beginner",
    teaser:
      "A dam upstream is saving one region from drought, while draining the farmland of three others. Who decides how the water is shared?",
  },
  {
    num: "02",
    title: "The Lights We Share",
    domain: "Energy Access",
    level: "Beginner",
    teaser:
      "A solar microgrid powers a town, yet capacity only covers 60 buildings. The community committee must decide which clinics, schools, and homes connect first.",
  },
  {
    num: "03",
    title: "The Scholarship or the Job",
    domain: "Youth & Opportunity",
    level: "Medium",
    teaser:
      "A student wins a full university scholarship abroad. Her family relies on her income now, while her home district needs trained engineers later.",
  },
  {
    num: "04",
    title: "The Lithium Beneath Us",
    domain: "Natural Resources",
    level: "Medium",
    teaser:
      "A lithium deposit sits beneath ancestral farmland. The mine promises jobs and local roads alongside land displacement and water-table risks.",
  },
  {
    num: "05",
    title: "The Debt That Built Our Roads",
    domain: "Public Finance",
    level: "Advanced",
    teaser:
      "A national government took a $2B infrastructure loan to connect rural markets. Debt repayments now squeeze school and hospital budgets.",
  },
  {
    num: "06",
    title: "The Data That Feeds Them",
    domain: "Technology & Sovereignty",
    level: "Advanced",
    teaser:
      "A foreign agri-tech firm offers satellite crop forecasting at zero upfront fee in exchange for exclusive ownership of all local farm yield data.",
  },
];

const levelColor: Record<Level, string> = {
  Beginner: "text-green",
  Medium: "text-gold-ink",
  Advanced: "text-terra-ink",
};

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Conundrums() {
  const [activeNum, setActiveNum] = useState<string | null>("01");
  const reduced = useReducedMotion();

  return (
    <section id="conundrums" className="bg-paper-deep py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal margin="-60px">
              <p className="folio text-green mb-4">Sample conundrums</p>
              <h2
                className="font-display font-bold text-ink leading-[1.06] text-balance mb-6"
                style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
              >
                Real African dilemmas your students can{" "}
                <span className="italic font-medium">debate in class.</span>
              </h2>
              <p className="text-ink-soft text-[16px] leading-[1.7] max-w-[380px]">
                Each one is built on a real issue: water, energy, land, jobs, debt and data.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 hairline-t">
            {conundrums.map((c) => {
              const isOpen = activeNum === c.num;
              const panelId = `conundrum-detail-${c.num}`;
              return (
                <div key={c.num} className="hairline-b">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setActiveNum(isOpen ? null : c.num)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group w-full min-h-[48px] text-left grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 md:gap-x-8 py-6"
                    >
                      <span className="font-display font-light text-[32px] md:text-[42px] leading-none text-ink-faint group-hover:text-terra-ink transition-colors duration-200">
                        {c.num}
                      </span>
                      <span>
                        <span
                          className={`block font-display font-semibold leading-[1.15] transition-colors duration-200 ${
                            isOpen ? "text-green" : "text-ink group-hover:text-green"
                          }`}
                          style={{ fontSize: "clamp(21px, 2.5vw, 29px)" }}
                        >
                          {c.title}
                        </span>
                        <span className="mt-2 block text-[14px] text-ink-faint">
                          {c.domain} · <span className={levelColor[c.level]}>{c.level}</span>
                        </span>
                      </span>
                      <span
                        className={`font-display text-2xl leading-none transition-transform duration-300 ${
                          isOpen ? "rotate-45 text-green" : "text-ink-soft group-hover:text-ink"
                        }`}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-0 sm:pl-[56px] md:pl-[74px] max-w-[640px] text-ink-soft text-[16px] leading-[1.7]">
                          {c.teaser}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
