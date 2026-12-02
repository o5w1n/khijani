"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    q: "What is Khijani?",
    a: "Khijani is a classroom platform that helps teachers run structured critical thinking lessons through two activities: live classroom conundrums (scenario, stakeholders, vote, and reflection) and branching Cascade Games. Every session updates a student's 6-dimension Khijani Index.",
  },
  {
    q: "How does the Khijani Index work?",
    a: "The Khijani Index scores six dimensions of critical thinking: Reasoning Quality, Evidence Use, Systems Thinking, Adaptability, Reflection, and Perspective. It evaluates how clearly students weigh competing evidence and revise their views rather than grading a single 'right' answer.",
  },
  {
    q: "What age groups is Khijani designed for?",
    a: "Khijani offers Beginner, Medium, and Advanced briefs and games tailored for students aged 9 to 16 across upper primary, Junior High School (JHS), and early Senior High School (SHS). Reading complexity and stakeholder nuance scale by level.",
  },
  {
    q: "Do students need email addresses or passwords?",
    a: "No. Teachers open a live classroom session and students join using a short KH- four-digit class code (for example KH-1042) alongside their first name — no student email addresses, passwords, or app downloads.",
  },
  {
    q: "What devices and internet connection do we need?",
    a: "Khijani runs in any standard web browser on school computer labs, tablets, or smartphones. Pages are lightweight for regular school Wi-Fi or mobile data and work smoothly in shared-device classrooms.",
  },
  {
    q: "How is student data protected?",
    a: "Because students join with a class code and first name only, Khijani avoids collecting unnecessary personal student data. School accounts follow Ghana Data Protection Act standards and strict role-based classroom isolation.",
  },
  {
    q: "How long does a lesson take, and does it fit our curriculum?",
    a: "A full conundrum runs in 25 to 45 minutes inside a standard lesson period, while Cascade Games fit shorter blocks. Topics complement Ghana Standards-Based, IGCSE Global Perspectives, IB Humanities, Social Studies, and Civic Education.",
  },
  {
    q: "Can schools add local dilemmas and how do we start?",
    a: "Yes. Partner schools can collaborate with our team to add local school scenarios alongside our shared library. Every school starts with a live 30-minute walkthrough where we set up your school admin account and help run your first class.",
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
              <p className="folio text-green mb-4">FAQ</p>
              <h2
                className="font-display font-bold text-ink leading-[1.06] text-balance mb-6"
                style={{ fontSize: "clamp(30px, 3.5vw, 44px)" }}
              >
                Common questions from{" "}
                <span className="italic font-medium">school leaders.</span>
              </h2>
              <div className="kente-rule w-16 mb-6" aria-hidden="true" />
              <p className="text-[16px] text-ink-soft leading-[1.65]">
                Clear answers on classroom setup, devices, student privacy, and
                curriculum fit.
              </p>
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
