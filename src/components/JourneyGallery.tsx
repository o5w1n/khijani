"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

interface Media {
  src: string;
  caption: string;
  aspect: "aspect-square" | "aspect-[4/3]" | "aspect-[3/4]";
}

interface Chapter {
  num: string;
  title: string;
  period: string;
  blurb: string;
  cover: string;
  media: Media[];
}

const chapters: Chapter[] = [
  {
    num: "01",
    title: "First Pilot",
    period: "Accra",
    blurb: "The first classroom debate, live vote, and written student reflections.",
    cover: "/images/Pilot 1/3.jpg",
    media: [
      {
        src: "/images/Pilot 1/2.jpg",
        caption: "Students reading the opening scenario",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 1/4.jpg",
        caption: "Vote phase — hands raised during class debate",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 1/5.jpg",
        caption: "Facilitators and students after the first session",
        aspect: "aspect-square",
      },
    ],
  },
  {
    num: "02",
    title: "Second Pilot",
    period: "Accra",
    blurb: "New scenarios, tighter pacing, and the first cohort tracking Index growth.",
    cover: "/images/Pilot 2/1.jpg",
    media: [
      {
        src: "/images/Pilot 2/2.jpg",
        caption: "Teachers reviewing class-wide reasoning patterns",
        aspect: "aspect-square",
      },
      {
        src: "/images/Pilot 2/3.jpg",
        caption: "Students completing the written reflection phase",
        aspect: "aspect-square",
      },
    ],
  },
  {
    num: "03",
    title: "Hult Prize Ghana",
    period: "2026 Nationals",
    blurb: "Presenting Khijani on the national stage as classroom-tested critical thinking.",
    cover: "/images/Hult prize/3.jpg",
    media: [
      {
        src: "/images/Hult prize/1.jpg",
        caption: "On stage at Hult Prize Ghana Nationals",
        aspect: "aspect-[3/4]",
      },
      {
        src: "/images/Hult prize/2.jpg",
        caption: "Delivering the national pitch",
        aspect: "aspect-[3/4]",
      },
      {
        src: "/images/Hult prize/4.jpg",
        caption: "The team after the pitch",
        aspect: "aspect-[4/3]",
      },
    ],
  },
];

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

function ChapterOverlay({
  chapter,
  onClose,
}: {
  chapter: Chapter;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      ref={dialogRef}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[110] bg-paper overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${chapter.title} — ${chapter.period}`}
    >
      <div className="kente-rule sticky top-0 z-10" aria-hidden="true" />
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pb-20">
        {/* Chapter header */}
        <div className="flex items-end justify-between gap-6 pt-10 pb-6 hairline-b mb-10">
          <div>
            <p className="folio text-green mb-3">
              {chapter.num} — {chapter.period}
            </p>
            <h3
              className="font-display font-bold text-ink leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 58px)" }}
            >
              {chapter.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn-press group inline-flex min-h-[44px] items-center gap-3 shrink-0 px-3 border border-rule hover:border-ink"
            aria-label="Close photo gallery"
          >
            <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.1em] text-ink-soft group-hover:text-ink transition-colors">
              Close
            </span>
            <span
              className="font-display text-2xl leading-none text-ink rotate-45 inline-block transition-transform duration-300 group-hover:rotate-[135deg]"
              aria-hidden="true"
            >
              +
            </span>
          </button>
        </div>

        <p className="font-display italic text-ink-soft text-[19px] md:text-[22px] leading-[1.5] max-w-[600px] mb-12">
          {chapter.blurb}
        </p>

        {/* Contact sheet preserving natural aspect ratios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
          {chapter.media.map((m, i) => (
            <motion.figure
              key={m.src}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 + i * 0.06, ease: EASE }}
            >
              <div className={`relative w-full ${m.aspect} overflow-hidden bg-paper-deep border border-rule`}>
                <Image
                  src={m.src}
                  alt=""
                  fill
                  priority={i === 0}
                  quality={75}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 pt-3 hairline-t mt-3">
                <span className="text-[14px] text-ink-soft">
                  {m.caption}
                </span>
                <span className="folio text-ink-faint shrink-0">
                  {chapter.num}.{i + 1}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function JourneyGallery() {
  const [openChapter, setOpenChapter] = useState<number | null>(null);
  const lastOpenerRef = useRef<HTMLButtonElement | null>(null);

  function openDialog(idx: number, opener: HTMLButtonElement) {
    lastOpenerRef.current = opener;
    setOpenChapter(idx);
  }

  function closeDialog() {
    setOpenChapter(null);
    requestAnimationFrame(() => {
      lastOpenerRef.current?.focus();
    });
  }

  return (
    <section id="pilots" className="bg-paper py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <Reveal margin="-60px" className="pb-6 hairline-b mb-12">
          <p className="folio text-green mb-3">From Accra classrooms</p>
          <h2
            className="font-display font-bold text-ink leading-[1.06] max-w-3xl text-balance mb-5"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
          >
            Tested with real <span className="italic font-medium">students.</span>
          </h2>
          <p className="text-ink-soft text-[17px] leading-[1.65] max-w-[62ch]">
            Two school pilots in Accra, including Wonder Heights International School, and the
            national stage at Hult Prize Ghana 2026. A full lesson fit in one period, and students
            often changed their minds after hearing the other side.
          </p>
        </Reveal>

        {/* Steady GPU-friendly 3-column editorial gallery */}
        <Reveal y={24} duration={0.65} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {chapters.map((ch, i) => (
            <button
              key={ch.num}
              type="button"
              onClick={(e) => openDialog(i, e.currentTarget)}
              className="btn-press group relative w-full h-[380px] md:h-[440px] overflow-hidden text-left bg-ink border border-rule-control"
              aria-label={`View photos from ${ch.title} (${ch.period})`}
            >
              <Image
                src={ch.cover}
                alt=""
                fill
                quality={75}
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
              <div
                className="absolute top-0 left-0 right-0 kente-rule opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="folio text-gold mb-2">
                  {ch.num} — {ch.period}
                </p>
                <h3 className="font-display font-bold text-paper leading-[1.1] text-[24px] md:text-[26px] mb-2">
                  {ch.title}
                </h3>
                <p className="text-paper/85 text-[14px] leading-[1.55] mb-3">
                  {ch.blurb}
                </p>
                <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-paper group-hover:text-gold transition-colors duration-200">
                  View {ch.media.length} photos →
                </p>
              </div>
            </button>
          ))}
        </Reveal>
      </div>

      <AnimatePresence>
        {openChapter !== null && (
          <ChapterOverlay
            chapter={chapters[openChapter]}
            onClose={closeDialog}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
