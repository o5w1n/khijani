"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

type Level = "Beginner" | "Medium" | "Advanced";
type FilterLevel = "All" | Level;

interface Conundrum {
  num: string;
  title: string;
  domain: string;
  level: Level;
  teaser: string;
  stakeholders: string[];
  samplePerspective: {
    speaker: string;
    argument: string;
  };
}

const conundrums: Conundrum[] = [
  {
    num: "01",
    title: "When the River Runs Dry",
    domain: "Climate & Food Security",
    level: "Beginner",
    teaser:
      "A dam upstream is saving one region from drought, while draining the farmland of three others. Who decides how the water is shared?",
    stakeholders: ["Upstream Hydro Authority", "Downstream Farmers", "Water Ministry"],
    samplePerspective: {
      speaker: "Downstream Farmers Association",
      argument:
        "We support electricity for clinics upstream, but cutting river flow below 40% during dry season wipes out three harvests. A fixed release schedule protects both power and food.",
    },
  },
  {
    num: "02",
    title: "The Lights We Share",
    domain: "Energy Access",
    level: "Beginner",
    teaser:
      "A solar microgrid powers a town, yet capacity only covers 60 buildings. The community committee must decide which clinics, schools, and homes connect first.",
    stakeholders: ["Clinic Matron", "Market Traders", "Village Committee"],
    samplePerspective: {
      speaker: "District Clinic Matron",
      argument:
        "Vaccines spoil within six hours if our cold storage loses power. Connecting the clinic and junior high school first protects the whole town, even if households wait for phase two.",
    },
  },
  {
    num: "03",
    title: "The Scholarship or the Job",
    domain: "Youth & Opportunity",
    level: "Medium",
    teaser:
      "A student wins a full university scholarship abroad. Her family relies on her income now, while her home district needs trained engineers later.",
    stakeholders: ["Graduating Student", "Parents", "Local Employer"],
    samplePerspective: {
      speaker: "Parents",
      argument:
        "Two younger siblings start senior high next term and fees are due now. Four years away without steady wages creates real hardship at home unless a bursary bridges the gap.",
    },
  },
  {
    num: "04",
    title: "The Lithium Beneath Us",
    domain: "Natural Resources",
    level: "Medium",
    teaser:
      "A lithium deposit sits beneath ancestral farmland. The mine promises jobs and local roads alongside land displacement and water-table risks.",
    stakeholders: ["Traditional Council", "Mining Consortium", "Youth Representatives"],
    samplePerspective: {
      speaker: "Youth Representatives",
      argument:
        "Local unemployment is above 35%, so rejecting investment outright costs our generation jobs. However, approval must require independent water testing and binding skills training.",
    },
  },
  {
    num: "05",
    title: "The Debt That Built Our Roads",
    domain: "Public Finance",
    level: "Advanced",
    teaser:
      "A national government took a $2B infrastructure loan to connect rural markets. Debt repayments now squeeze school and hospital budgets.",
    stakeholders: ["Finance Ministry", "Teachers Union", "External Lender"],
    samplePerspective: {
      speaker: "Teachers Union",
      argument:
        "Better highways lowered crop transport losses, yet textbook budgets have been frozen for two years to service interest. Renegotiating repayment terms is urgent for classrooms.",
    },
  },
  {
    num: "06",
    title: "The Data That Feeds Them",
    domain: "Technology & Sovereignty",
    level: "Advanced",
    teaser:
      "A foreign agri-tech firm offers satellite crop forecasting at zero upfront fee in exchange for exclusive ownership of all local farm yield data.",
    stakeholders: ["Smallholder Co-op", "Agri-Tech Firm", "Data Protection Regulator"],
    samplePerspective: {
      speaker: "Data Protection Regulator",
      argument:
        "Farmers benefit from early rainfall alerts, but exclusive foreign ownership of soil and yield records gives one private buyer pricing power over local harvests.",
    },
  },
];

const filters: FilterLevel[] = ["All", "Beginner", "Medium", "Advanced"];

const levelColor: Record<Level, string> = {
  Beginner: "text-green",
  Medium: "text-gold-ink",
  Advanced: "text-terra-ink",
};

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Conundrums() {
  const [activeFilter, setActiveFilter] = useState<FilterLevel>("All");
  const [activeNum, setActiveNum] = useState<string | null>("01");
  const [openSampleNum, setOpenSampleNum] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleBriefs =
    activeFilter === "All"
      ? conundrums
      : conundrums.filter((c) => c.level === activeFilter);

  const selectFilter = (lvl: FilterLevel) => {
    setActiveFilter(lvl);
    const matching = lvl === "All" ? conundrums : conundrums.filter((c) => c.level === lvl);
    if (matching.length > 0 && !matching.some((c) => c.num === activeNum)) {
      setActiveNum(matching[0].num);
    }
  };

  function handleTabKeyDown(e: React.KeyboardEvent, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIdx = (idx + 1) % filters.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + filters.length) % filters.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = filters.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      selectFilter(filters[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section id="conundrums" className="bg-paper-deep py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: sticky filter sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal margin="-60px">
              <p className="folio text-green mb-4">Sample Briefs</p>
              <h2
                className="font-display font-bold text-ink leading-[1.06] text-balance mb-6"
                style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
              >
                Real African dilemmas your students can{" "}
                <span className="italic font-medium">debate in class.</span>
              </h2>
              <div className="kente-rule w-16 mb-6" aria-hidden="true" />
              <p className="text-ink-soft text-[16px] leading-[1.7] mb-8 max-w-[380px]">
                Every brief is built around documented regional issues — water
                rights, energy access, natural resources, and public debt —
                supporting Ghana Standards-Based, IGCSE Global Perspectives, and
                IB Humanities lessons.
              </p>

              {/* Accessible level tabs */}
              <div className="hairline-t" role="tablist" aria-label="Filter sample briefs by difficulty">
                {filters.map((lvl, idx) => {
                  const isActive = activeFilter === lvl;
                  const count =
                    lvl === "All"
                      ? conundrums.length
                      : conundrums.filter((c) => c.level === lvl).length;
                  return (
                    <button
                      key={lvl}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`brief-tab-${lvl}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="conundrums-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectFilter(lvl)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="group w-full flex min-h-[44px] items-center justify-between py-3 hairline-b text-left"
                    >
                      <span
                        className={`font-mono text-[14px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 ${
                          isActive
                            ? lvl === "All"
                              ? "text-ink"
                              : levelColor[lvl]
                            : "text-ink-faint group-hover:text-ink"
                        }`}
                      >
                        {lvl} ({count})
                      </span>
                      <span className="font-display text-[15px] italic text-ink-soft">
                        {isActive ? "Selected" : "Show"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="folio text-ink-faint mt-6">
                Full briefs and Cascade Games open inside the classroom edition.
              </p>
            </Reveal>
          </div>

          {/* Right: open brief list */}
          <div
            id="conundrums-panel"
            role="tabpanel"
            aria-labelledby={`brief-tab-${activeFilter}`}
            className="lg:col-span-8 hairline-t"
          >
            {visibleBriefs.map((c) => {
              const isOpen = activeNum === c.num;
              const isSampleOpen = openSampleNum === c.num;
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
                        <span className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span className="folio text-ink-faint">{c.domain}</span>
                          <span className={`folio ${levelColor[c.level]}`}>
                            {c.level}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`font-display text-2xl leading-none transition-transform duration-300 ${
                          isOpen
                            ? "rotate-45 text-green"
                            : "text-ink-soft group-hover:text-ink"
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
                        <div className="pb-7 pl-0 sm:pl-[56px] md:pl-[74px] space-y-4 max-w-[640px]">
                          <p className="text-ink-soft text-[16px] leading-[1.7]">
                            {c.teaser}
                          </p>

                          <div className="space-y-2">
                            <p className="folio text-ink-faint">Stakeholders in the lesson</p>
                            <div className="flex flex-wrap gap-2">
                              {c.stakeholders.map((st) => (
                                <span
                                  key={st}
                                  className="px-3 py-1.5 border border-rule bg-paper font-mono text-[12px] font-semibold text-ink"
                                >
                                  {st}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenSampleNum(isSampleOpen ? null : c.num)
                              }
                              aria-expanded={isSampleOpen}
                              className="btn-press inline-flex min-h-[40px] items-center gap-2 text-[14px] font-semibold text-green underline underline-offset-4 decoration-green/50 hover:text-terra-ink hover:decoration-terra-ink"
                            >
                              {isSampleOpen
                                ? "Hide sample stakeholder view"
                                : "Read a sample stakeholder view →"}
                            </button>

                            {isSampleOpen && (
                              <div className="mt-3 p-4 border border-green/40 bg-paper space-y-1.5">
                                <p className="folio text-green">
                                  {c.samplePerspective.speaker}
                                </p>
                                <p className="text-[15px] text-ink-soft leading-[1.65]">
                                  &ldquo;{c.samplePerspective.argument}&rdquo;
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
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
