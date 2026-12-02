"use client";

import { Reveal } from "@/components/Reveal";

const pilotObservations = [
  {
    num: "01",
    label: "40-Minute Classroom Format",
    heading: "Fits straight into a live lesson period.",
    detail:
      "Students joined on school devices using a four-digit KH- class code with no emails or passwords. Classes moved smoothly from reading the dilemma through stakeholder review, live voting, and written reflection within one standard period.",
    source: "Accra Pilot Cohorts 1 & 2",
  },
  {
    num: "02",
    label: "Observable Reasoning Shifts",
    heading: "Students revised views after hearing opposing stakes.",
    detail:
      "During live classroom votes, students regularly reconsidered their first position after reading competing stakeholder briefs and discussing trade-offs aloud — backing final choices with concrete evidence rather than single-line guesses.",
    source: "Live Vote & Reflection Logs",
  },
  {
    num: "03",
    label: "Built With Partner Classrooms",
    heading: "Tested in Accra and presented at Hult Prize Nationals.",
    detail:
      "Piloted in classrooms in Accra (including Wonder Heights International School) and presented at Hult Prize Ghana Nationals 2026. Schools can trial a single class first before introducing Khijani across a whole department.",
    source: "Accra, Ghana — 2026",
  },
];

export default function Testimonials() {
  return (
    <section id="pilots" className="relative bg-green-deep py-20 md:py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 kente-rule" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none bg-noise opacity-30" aria-hidden="true" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <Reveal
          margin="-60px"
          className="flex flex-wrap items-end justify-between gap-6 pb-6 border-b border-paper/20 mb-12"
        >
          <div>
            <p className="folio text-gold mb-3">Pilot Results</p>
            <h2
              className="font-display font-bold text-paper leading-[1.06] max-w-2xl text-balance"
              style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
            >
              Tested in live Accra{" "}
              <span className="italic font-medium">classrooms.</span>
            </h2>
          </div>
          <span className="folio text-paper/80 shrink-0 pb-1">
            Two completed school pilots — 2026
          </span>
        </Reveal>

        {/* Three verified evidence columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-paper/20">
          {pilotObservations.map((item, i) => (
            <Reveal
              key={item.num}
              y={24}
              delay={i * 0.1}
              margin="-30px"
              className="flex flex-col py-8 md:py-2 md:px-10 first:pl-0 last:pr-0 border-b md:border-b-0 border-paper/20 last:border-b-0"
            >
              <p className="folio text-gold mb-4">
                {item.num} — {item.label}
              </p>
              <h3 className="font-display font-semibold text-paper text-[22px] leading-snug mb-4">
                {item.heading}
              </h3>
              <p className="text-paper/85 text-[16px] leading-[1.7] flex-1 mb-6">
                {item.detail}
              </p>
              <p className="pt-4 border-t border-paper/20 folio text-paper/75">
                {item.source}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
