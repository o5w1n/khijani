"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const included = [
  "Every conundrum and Cascade Game",
  "Automatic Khijani Index scoring",
  "A live view of each class as it works",
  "Setup and a guided first lesson",
];

export default function ForSchools() {
  return (
    <section id="for-schools" className="bg-paper py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <Reveal margin="-60px" className="lg:col-span-6">
          <p className="folio text-green mb-3">For schools</p>
          <h2
            className="font-display font-bold text-ink leading-[1.06] text-balance mb-5"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            Start with one class. Grow to{" "}
            <span className="italic font-medium">the whole school.</span>
          </h2>
          <p className="text-[17px] text-ink-soft leading-[1.65] max-w-[48ch]">
            Try Khijani with one class this term. When it works for you, we bring in more classes
            and teachers.
          </p>
        </Reveal>

        <Reveal y={24} margin="-30px" className="lg:col-span-6 border border-rule bg-paper-deep p-7 md:p-10">
          <ul className="hairline-t mb-8">
            {included.map((item) => (
              <li key={item} className="py-3.5 hairline-b text-[17px] text-ink">
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/demo"
            className="btn-press group flex min-h-[48px] items-center justify-between px-6 py-4 bg-green text-paper hover:bg-green-deep"
          >
            <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.08em]">
              Book a school walkthrough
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
    </section>
  );
}
