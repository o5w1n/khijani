"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    q: "Which students is it for?",
    a: "Upper primary to early senior high, roughly ages 9 to 16. Each conundrum is marked Beginner, Medium or Advanced.",
  },
  {
    q: "What devices do we need?",
    a: "Any web browser: computer lab, tablets or phones. Pages are light enough for school Wi-Fi or mobile data, and shared devices work fine.",
  },
  {
    q: "How is student data handled?",
    a: "Students join with a short code. They don't need an email address or password, so we hold very little about them, and each school sees only its own classes.",
  },
  {
    q: "How long does a lesson take?",
    a: "A conundrum fits in one lesson period, around 40 minutes. A Cascade Game takes less.",
  },
  {
    q: "How do we start?",
    a: "Book a 30-minute walkthrough. We set up your school's account and help you run the first lesson. We can also add dilemmas from your own area.",
  },
];

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="bg-paper-deep py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left sticky heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <p className="folio text-green mb-4">Questions</p>
              <h2
                className="font-display font-bold text-ink leading-[1.06] text-balance mb-6"
                style={{ fontSize: "clamp(30px, 3.5vw, 44px)" }}
              >
                Common questions from{" "}
                <span className="italic font-medium">school leaders.</span>
              </h2>
            </Reveal>
          </div>

          {/* Ruled accordion */}
          <div className="lg:col-span-8 hairline-t">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              return (
                <Reveal
                  key={item.q}
                  y={16}
                  duration={0.45}
                  delay={i * 0.03}
                  margin="-20px"
                  className="hairline-b"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="w-full min-h-[48px] flex items-baseline justify-between gap-6 py-6 text-left group"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span className="flex items-baseline gap-5">
                        <span className="folio text-ink-faint shrink-0">
                          Q.{String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display font-semibold text-[19px] md:text-[21px] leading-snug transition-colors duration-200 ${
                            isOpen ? "text-green" : "text-ink group-hover:text-green"
                          }`}
                        >
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={`font-display text-2xl leading-none shrink-0 transition-transform duration-300 ${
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
                        transition={{ duration: 0.28, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pl-0 sm:pl-[60px] max-w-[640px]">
                          <p className="text-[16px] text-ink-soft leading-[1.7]">
                            {item.a}
                          </p>
                          {i === faqs.length - 1 && (
                            <Link
                              href="/demo"
                              className="mt-3 inline-flex min-h-[40px] items-center text-[15px] font-semibold text-green underline underline-offset-4 decoration-green/50 hover:text-terra-ink hover:decoration-terra-ink"
                            >
                              Book a school walkthrough →
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
