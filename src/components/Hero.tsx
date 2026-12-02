import Image from "next/image";
import Link from "next/link";
import { STUDENT_APP_URL } from "@/lib/site";

const summaryStrip = [
  {
    num: "01",
    label: "Fits one lesson period",
    note: "25 to 45 minute guided sessions",
  },
  {
    num: "02",
    label: "Zero student accounts",
    note: "Students join with a KH- class code",
  },
  {
    num: "03",
    label: "Clear teacher visibility",
    note: "6-dimension Khijani Index reports",
  },
];

export default function Hero() {
  return (
    <section className="relative bg-paper pt-24 md:pt-28 pb-10 md:pb-14">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Asymmetric 12-column above-the-fold split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-12 md:pb-14">
          {/* Left: Clear school-first value proposition */}
          <div className="lg:col-span-6 pt-2 md:pt-4">
            <p className="folio text-green mb-4">
              Critical Thinking Platform for African Schools
            </p>

            <h1
              className="font-display font-bold text-ink leading-[1.05] tracking-[-0.02em] text-balance mb-6"
              style={{ fontSize: "clamp(36px, 4.4vw, 58px)" }}
            >
              Structured critical thinking lessons for African{" "}
              <span className="italic font-semibold text-terra-ink">classrooms.</span>
            </h1>

            <p className="text-ink-soft text-[17px] md:text-[18px] leading-[1.65] max-w-[56ch] mb-8">
              Students work through real African dilemmas and branching Cascade
              Games inside a normal 30 to 45 minute lesson. They join with a
              four-digit <span className="font-mono text-[15px] font-semibold text-ink">KH-</span>{" "}
              class code with no emails or passwords, while teachers track
              reasoning growth across six clear dimensions.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <Link
                href="/demo"
                className="btn-press group flex min-h-[48px] items-center justify-between gap-4 px-6 py-3.5 bg-green text-paper hover:bg-green-deep"
              >
                <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.1em]">
                  Book a School Walkthrough
                </span>
                <span
                  className="font-display text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>

              <a
                href="#how-it-works"
                className="btn-press group flex min-h-[48px] items-center justify-between gap-4 px-6 py-3.5 border border-ink text-ink hover:bg-ink hover:text-paper"
              >
                <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.1em]">
                  See How a Lesson Runs
                </span>
                <span
                  className="font-display text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </div>

            <a
              href={STUDENT_APP_URL}
              className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-green underline underline-offset-4 decoration-green/50 hover:text-terra-ink hover:decoration-terra-ink transition-colors duration-200"
            >
              <span>Student in class? Enter your class code</span>
              <span
                className="font-display text-base leading-none transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>

          {/* Right: Documentary classroom photo + live product snapshot */}
          <div className="lg:col-span-6 space-y-4">
            <figure>
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-paper-deep border border-rule">
                <Image
                  src="/images/hero.jpg"
                  alt="Students from a Khijani pilot session gathered on a school balcony in Accra"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-[center_28%]"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 pt-2.5">
                <span className="text-[14px] italic text-ink-faint">
                  Pilot classroom students in Accra after a live voting session.
                </span>
              </figcaption>
            </figure>

            {/* Live Classroom Preview card — sharp editorial borders, zero dots */}
            <div className="border border-rule bg-paper-deep p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 hairline-b">
                <span className="folio text-green">Live Teacher Projection</span>
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
                  Class Code KH-1042
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display font-semibold text-[18px] text-ink">
                  Brief 01: When the River Runs Dry
                </p>
                <span className="text-[14px] text-ink-soft">
                  28 of 30 students submitted reasoning
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-paper border border-green/40 p-3 space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-ink">Share water quota</span>
                    <span className="font-mono text-[13px] font-semibold text-green">64%</span>
                  </div>
                  <div className="h-[3px] w-full bg-paper-deep overflow-hidden">
                    <div className="h-full bg-green w-[64%]" />
                  </div>
                </div>
                <div className="bg-paper border border-rule p-3 space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-ink">Prioritise upstream dam</span>
                    <span className="font-mono text-[13px] font-semibold text-terra-ink">36%</span>
                  </div>
                  <div className="h-[3px] w-full bg-paper-deep overflow-hidden">
                    <div className="h-full bg-terra-ink w-[36%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary strip */}
        <div className="hairline-t grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(24,28,24,0.16)]">
          {summaryStrip.map((item) => (
            <div key={item.num} className="flex items-baseline gap-4 py-5 sm:px-6 first:pl-0 last:pr-0">
              <span className="font-display font-light text-[28px] text-terra-ink leading-none">
                {item.num}
              </span>
              <p className="text-[16px] text-ink leading-snug">
                <span className="font-semibold">{item.label}</span>{" "}
                <span className="text-ink-soft">— {item.note}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
