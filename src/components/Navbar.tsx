"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import BrandMark from "@/components/BrandMark";
import { PORTAL_LOGIN_URL, STUDENT_APP_URL } from "@/lib/site";

const navLinks = [
  { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { label: "Sample Briefs", href: "/#conundrums", sectionId: "conundrums" },
  { label: "Pilot Results", href: "/#pilots", sectionId: "pilots" },
  { label: "For Schools", href: "/#for-schools", sectionId: "for-schools" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
];

const NAV_LINK_CLS =
  "font-mono text-[13px] xl:text-[14px] font-semibold uppercase tracking-[0.06em] inline-flex min-h-[40px] items-center border-b-2 transition-colors duration-200 whitespace-nowrap";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const reduced = useReducedMotion();
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.sectionId);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        openBtnRef.current?.focus();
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
  }, [open]);

  function closeDrawer() {
    setOpen(false);
    openBtnRef.current?.focus();
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-paper transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_rgba(24,28,24,0.16)]" : ""
        }`}
      >
        <div className="kente-rule" aria-hidden="true" />
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 inline-flex min-h-[40px] items-center">
            <BrandMark size="sm" />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${NAV_LINK_CLS} ${
                    isActive
                      ? "border-green text-ink"
                      : "border-transparent text-ink-soft hover:text-terra-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Audience CTAs */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={STUDENT_APP_URL}
              className="font-mono text-[13px] xl:text-[14px] font-semibold uppercase tracking-[0.06em] inline-flex min-h-[40px] items-center text-green hover:text-terra-ink transition-colors duration-200 whitespace-nowrap"
            >
              Class code
            </a>
            <a
              href={PORTAL_LOGIN_URL}
              className="font-mono text-[13px] xl:text-[14px] font-semibold uppercase tracking-[0.06em] inline-flex min-h-[40px] items-center text-ink-soft hover:text-terra-ink transition-colors duration-200 whitespace-nowrap"
            >
              Teacher log in
            </a>
            <Link
              href="/demo"
              className="btn-press inline-flex min-h-[40px] items-center px-4 border border-ink font-mono text-[13px] xl:text-[14px] font-semibold uppercase tracking-[0.06em] text-ink hover:bg-ink hover:text-paper whitespace-nowrap"
            >
              Request a demo
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={openBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden btn-press inline-flex h-11 w-11 items-center justify-center text-ink"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden="true"
            >
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-paper flex flex-col px-6 pt-6 pb-8 overflow-y-auto"
          >
            <div className="kente-rule absolute top-0 left-0 right-0" aria-hidden="true" />
            <div className="flex items-center justify-between mb-10 mt-2">
              <BrandMark size="sm" />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeDrawer}
                className="btn-press inline-flex h-11 w-11 items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.04 + i * 0.06,
                    duration: 0.35,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="hairline-b"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between py-4 min-h-[48px]"
                  >
                    <span className="font-display text-3xl font-semibold text-ink group-hover:italic group-hover:text-terra-ink transition-colors duration-200">
                      {link.label}
                    </span>
                    <span className="folio text-ink-faint">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.35 }}
              className="mt-auto pt-8 flex flex-col gap-3"
            >
              <a
                href={STUDENT_APP_URL}
                className="btn-press flex min-h-[44px] w-full items-center justify-center border border-rule-control px-4 font-mono text-[14px] font-semibold uppercase tracking-[0.06em] text-green"
              >
                Enter your class code
              </a>
              <a
                href={PORTAL_LOGIN_URL}
                className="btn-press flex min-h-[44px] w-full items-center justify-center border border-ink px-4 font-mono text-[14px] font-semibold uppercase tracking-[0.06em] text-ink"
              >
                Teacher log in
              </a>
              <Link
                href="/demo"
                onClick={() => setOpen(false)}
                className="btn-press flex min-h-[44px] w-full items-center justify-center bg-ink px-4 font-mono text-[14px] font-semibold uppercase tracking-[0.06em] text-paper"
              >
                Request a demo
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
