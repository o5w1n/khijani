"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

const singleClassPoints = [
  "One class joining with KH- four-digit student codes",
  "Full library of African conundrums and Cascade Games",
  "Automatic 6-dimension Khijani Index scoring",
  "Live teacher session monitor and class vote reveal",
  "Guided onboarding and first-session walkthrough",
];

const wholeSchoolPoints = [
  "Multiple classes across departments and year groups",
  "Student reasoning growth tracked across all 6 Index dimensions",
  "School admin analytics and teacher invitation portal",
  "Printable student code cards and class progress reports",
  "Support for bespoke school dilemmas and dedicated setup",
];

export default function ForSchools() {
  return (
    <section id="for-schools" className="bg-paper py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Header */}
        <Reveal margin="-60px" className="pb-6 hairline-b mb-12">
          <p className="folio text-green mb-3">For Schools</p>
          <h2
            className="font-display font-bold text-ink leading-[1.06] max-w-3xl text-balance"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            Start with one class, or roll out across{" "}
            <span className="italic font-medium">your whole school.</span>
          </h2>
        </Reveal>

        {/* Full-width balanced 1280px 2-column comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Single Class */}
          <Reveal
            y={24}
            margin="-30px"
            className="flex flex-col border border-rule bg-paper p-7 md:p-10"
          >
            <p className="folio text-ink-faint mb-5">For one classroom</p>
            <h3
              className="font-display font-bold text-ink leading-none mb-4"
              style={{ fontSize: "clamp(34px, 4vw, 48px)" }}
            >
              One Class
            </h3>
            <p className="text-[16px] text-ink-soft mb-8 leading-[1.65]">
              Run Khijani in a single classroom this term so teachers and school
              leaders can evaluate student engagement firsthand before expanding.
            </p>

            <ol className="hairline-t mb-9 flex-1">
              {singleClassPoints.map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 py-3.5 hairline-b text-[16px] text-ink-soft"
                >
                  <span className="folio text-green shrink-0" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <Link
              href="/demo?scope=one-class"
              className="btn-press group flex min-h-[48px] items-center justify-between px-6 py-4 border border-ink text-ink hover:bg-ink hover:text-paper"
            >
              <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.08em]">
                Start a One-Class Pilot
              </span>
              <span
                className="font-display text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </Reveal>

          {/* Whole School */}
          <Reveal
            y={24}
            delay={0.08}
            margin="-30px"
            className="flex flex-col border border-ink bg-paper-deep p-7 md:p-10"
          >
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <p className="folio text-green">School-wide</p>
              <span className="folio text-terra-ink">Institutional Setup</span>
            </div>
            <h3
              className="font-display font-bold text-ink leading-none mb-4"
              style={{ fontSize: "clamp(34px, 4vw, 48px)" }}
            >
              Whole School
            </h3>
            <p className="text-[16px] text-ink-soft mb-8 leading-[1.65]">
              Department-wide onboarding with school-level Khijani Index
              analytics, teacher account setup, and ongoing curriculum support.
            </p>

            <ol className="hairline-t mb-9 flex-1">
              {wholeSchoolPoints.map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 py-3.5 hairline-b text-[16px] text-ink-soft"
                >
                  <span className="folio text-terra-ink shrink-0" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <Link
              href="/demo?scope=whole-school"
              className="btn-press group flex min-h-[48px] items-center justify-between px-6 py-4 bg-green text-paper hover:bg-green-deep"
            >
              <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.08em]">
                Plan a School Rollout
              </span>
              <span
                className="font-display text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <p className="mt-8 text-[16px] text-ink-soft">
          Have a quick question before booking?{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center text-[16px] font-semibold text-green underline underline-offset-4 decoration-green/50 hover:text-terra-ink hover:decoration-terra-ink transition-colors"
          >
            Message us on WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}
