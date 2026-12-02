import Image from "next/image";
import Link from "next/link";
import { STUDENT_APP_URL } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative bg-paper pt-24 md:pt-28 pb-10 md:pb-14">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Asymmetric 12-column above-the-fold split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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

            <p className="text-ink-soft text-[17px] md:text-[18px] leading-[1.65] max-w-[48ch] mb-8">
              Students debate real African dilemmas and play short decision games,
              all inside one lesson. Teachers see how their reasoning grows.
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

          {/* Right: documentary classroom photo */}
          <div className="lg:col-span-6">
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

          </div>
        </div>

      </div>
    </section>
  );
}
