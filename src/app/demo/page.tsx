import { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoForm from "@/components/DemoForm";
import { buildPageMetadata, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a demo — Khijani Africa",
  description:
    "See Khijani in a real classroom. Tell us about your school and we'll arrange a walkthrough of conundrums, Cascade Games, the teacher portal and the 6-dimension Khijani Index.",
  ogDescription:
    "Arrange a school walkthrough of Khijani's conundrums, Cascade Games, teacher portal and Khijani Index.",
  path: "/demo",
});

const STEPS = [
  "We reply within two working days to find a time that suits your school.",
  "A 30-minute walkthrough covering a live conundrum, Cascade Games, the teacher portal, and the 6-dimension Khijani Index.",
  "If it fits your timetable, we set up your school admin account and help you run a first class.",
];

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="bg-paper pt-28 md:pt-36 pb-24 md:pb-32">
          <div className="max-w-[1180px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-5">
              <p className="folio text-green mb-5">For Schools</p>
              <h1
                className="font-display font-bold text-ink leading-[1.05] text-balance mb-6"
                style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
              >
                See Khijani in <span className="italic font-medium">your</span> classroom.
              </h1>
              <p className="text-[17px] text-ink-soft leading-[1.7] mb-8">
                Tell us a little about your school. We&apos;ll walk you through how
                conundrums and Cascade Games run in a 30–45 minute period, what
                teachers see live, and how student reasoning grows across a term.
              </p>
              <ol className="space-y-5 hairline-t pt-7">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="folio text-terra-ink pt-1 shrink-0">0{i + 1}</span>
                    <span className="text-[16px] text-ink-soft leading-[1.6]">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 hairline-t text-[15px] text-ink-soft">
                Prefer a quick chat first?{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center font-semibold text-green underline underline-offset-4 decoration-green/50 hover:text-terra-ink hover:decoration-terra-ink"
                >
                  Message us on WhatsApp →
                </a>
              </div>
            </div>
            <div className="md:col-span-7 relative">
              <Suspense
                fallback={
                  <div className="border border-rule bg-paper-deep p-8 text-[16px] text-ink-soft">
                    Loading school walkthrough form…
                  </div>
                }
              >
                <DemoForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
