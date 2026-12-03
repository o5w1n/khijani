import Image from "next/image";
import Link from "next/link";
import { STUDENT_APP_URL } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-end bg-ink text-paper pt-16 overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Students from a Khijani pilot session gathered on a school balcony in Accra"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_26%]"
      />
      {/* Editorial warm-dark gradient scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(24,28,24,0.15) 0%, rgba(24,28,24,0.35) 18%, rgba(17,24,19,0.8) 38%, rgba(17,24,19,0.92) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 pb-8 md:pb-10 pt-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1
              className="font-display font-normal text-gold leading-[0.95] tracking-[-0.02em] text-balance"
              style={{ fontSize: "clamp(42px, 8vw, 112px)" }}
            >
              Structured critical thinking for{" "}
              <span className="italic font-semibold text-paper">African classrooms.</span>
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-[18px] md:text-[19px] text-paper/90 leading-[1.65]">
              Students debate real African dilemmas and play short decision games inside a single lesson, while teachers see how reasoning grows.
            </p>
            <div className="space-y-3">
              <Link
                href="/demo"
                className="btn-press group inline-flex w-full min-h-[48px] items-center justify-between px-6 py-3.5 bg-paper text-ink hover:bg-gold"
              >
                <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.12em]">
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
                href={STUDENT_APP_URL}
                className="group inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-paper underline underline-offset-4 decoration-paper/50 hover:text-gold"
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
          </div>
        </div>
      </div>
    </section>
  );
}
