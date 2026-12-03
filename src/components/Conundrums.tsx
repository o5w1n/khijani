"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

interface ConundrumItem {
  id: string;
  title: string;
  theme: string;
  tension: string;
  teaser: string;
}

const initialConundrums: ConundrumItem[] = [
  {
    id: "river-runs-dry",
    title: "When the River Runs Dry",
    theme: "Climate & Food Security",
    tension: "Power vs. Harvest",
    teaser:
      "An upstream dam powers clinics while reducing dry-season river flow to three farming towns.",
  },
  {
    id: "lights-we-share",
    title: "The Lights We Share",
    theme: "Energy Access",
    tension: "Clinics vs. Homes",
    teaser:
      "A town solar microgrid covers 60 buildings — forcing a choice between clinics, markets, and homes.",
  },
  {
    id: "scholarship-or-job",
    title: "The Scholarship or the Job",
    theme: "Youth & Opportunity",
    tension: "Abroad vs. Home",
    teaser:
      "A student wins a scholarship abroad while her family depends on local income today.",
  },
  {
    id: "lithium-beneath-us",
    title: "The Lithium Beneath Us",
    theme: "Natural Resources",
    tension: "Jobs vs. Farmland",
    teaser:
      "A lithium deposit beneath farmland promises jobs alongside displacement and water-table risks.",
  },
  {
    id: "debt-built-roads",
    title: "The Debt That Built Our Roads",
    theme: "Public Finance",
    tension: "Roads vs. Schools",
    teaser:
      "A $2B highway loan connects rural markets while debt repayments squeeze school budgets.",
  },
  {
    id: "data-feeds-them",
    title: "The Data That Feeds Them",
    theme: "Technology & Sovereignty",
    tension: "Forecasts vs. Ownership",
    teaser:
      "Satellite crop forecasts arrive free upfront in exchange for exclusive rights to local yield data.",
  },
];

function shuffleWithNewTop(prev: ConundrumItem[]): ConundrumItem[] {
  const next = [...prev];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  if (next[0].id === prev[0].id && next.length > 1) {
    const swapIdx = 1 + Math.floor(Math.random() * (next.length - 1));
    [next[0], next[swapIdx]] = [next[swapIdx], next[0]];
  }
  return next;
}

const AFRICA_PATH =
  "M 120,25 C 158,10 205,8 250,22 L 285,42 C 294,62 296,85 294,108 L 296,132 C 298,145 298,154 294,162 L 282,185 C 268,220 253,255 238,285 L 215,328 C 198,356 178,374 155,380 L 130,378 C 108,372 88,358 70,338 L 50,308 C 36,278 30,250 34,224 L 28,200 C 20,176 16,152 22,128 C 28,106 40,88 54,72 L 68,54 C 75,40 86,28 100,22 Z";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Conundrums() {
  const [items, setItems] = useState<ConundrumItem[]>(initialConundrums);
  const sectionRef = useRef<HTMLElement>(null);
  const wasVisibleRef = useRef<boolean>(false);
  const hasEnteredOnceRef = useRef<boolean>(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isNowVisible = entry.isIntersecting;
        if (isNowVisible && !wasVisibleRef.current) {
          if (hasEnteredOnceRef.current) {
            setItems((prev) => shuffleWithNewTop(prev));
          } else {
            hasEnteredOnceRef.current = true;
          }
        }
        wasVisibleRef.current = isNowVisible;
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [lead, ...rest] = items;

  return (
    <section ref={sectionRef} id="conundrums" className="relative bg-paper-deep py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 320 420"
          className="absolute right-[-10%] top-[-4%] h-[860px] w-auto text-green opacity-[0.08]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d={AFRICA_PATH} />
          <path d={AFRICA_PATH} transform="translate(8,8)" strokeWidth="0.75" />
        </svg>
      </div>
      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 space-y-12">
        {/* Section header — original Briefs typography */}
        <Reveal margin="-60px" className="pb-6 hairline-b">
          <p className="folio text-green mb-4">Conundrums</p>
          <h2
            className="font-display font-bold text-ink leading-[1.05] text-balance max-w-2xl"
            style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
          >
            Six real African dilemmas built for{" "}
            <span className="italic font-medium">debate.</span>
          </h2>
        </Reveal>

        {/* Inverted D3 Asymmetric Broadsheet Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured lead card — warm white/paper surface */}
          <motion.article
            key={lead.id}
            layout={!reduced}
            transition={{ duration: 0.45, ease: EASE }}
            className="lg:col-span-5 bg-paper p-7 md:p-9 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <p className="folio text-green">{lead.theme}</p>
              <h3
                className="font-display font-semibold text-ink leading-[1.15]"
                style={{ fontSize: "clamp(21px, 2.6vw, 30px)" }}
              >
                {lead.title}
              </h3>
              <p className="text-[17px] text-ink-soft leading-[1.7]">
                {lead.teaser}
              </p>
            </div>

            <p className="pt-5 hairline-t folio text-terra-ink">
              {lead.tension}
            </p>
          </motion.article>

          {/* Remaining 5 cards — deep forest green surface */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rest.map((c, idx) => (
              <motion.article
                key={c.id}
                layout={!reduced}
                transition={{ duration: 0.45, ease: EASE }}
                className={`bg-green-deep text-paper p-6 md:p-7 space-y-2.5 ${
                  idx === rest.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <p className="folio text-gold">{c.theme}</p>
                <h3
                  className="font-display font-semibold text-paper leading-[1.15]"
                  style={{ fontSize: "clamp(21px, 2.6vw, 30px)" }}
                >
                  {c.title}
                </h3>
                <p className="text-[16px] text-paper/85 leading-[1.65]">
                  {c.teaser}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
