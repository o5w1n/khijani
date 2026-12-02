"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="relative bg-green-deep overflow-hidden">
      <div className="kente-rule" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none bg-noise opacity-25" aria-hidden="true" />

      {/* Right-edge brand watermark */}
      <div
        className="hidden sm:flex absolute inset-y-0 right-0 items-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src="/images/footer-mark.png"
          alt=""
          width={720}
          height={720}
          quality={75}
          sizes="40vw"
          className="h-[120%] w-auto object-contain translate-x-1/4 opacity-20"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <Reveal y={24} duration={0.65} className="max-w-[760px]">
          <p className="folio text-gold mb-5">Get Started</p>
          <h2
            className="font-display font-bold text-paper leading-[1.06] text-balance mb-6"
            style={{ fontSize: "clamp(34px, 5vw, 60px)" }}
          >
            See how Khijani works in{" "}
            <span className="italic font-medium">your classroom.</span>
          </h2>
          <p className="text-paper/85 text-[17px] leading-[1.7] mb-10 max-w-[560px]">
            Book a 30-minute walkthrough with your leadership or teaching team.
            We set up your school admin account and guide your teachers through
            their first live session.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-[640px]">
            <Link
              href="/demo"
              className="btn-press group flex min-h-[48px] flex-1 items-center justify-between gap-4 px-6 py-4 bg-paper text-ink hover:bg-gold"
            >
              <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.08em]">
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
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press group flex min-h-[48px] flex-1 items-center justify-between gap-4 px-6 py-4 border border-paper/65 text-paper hover:border-paper hover:bg-paper/10"
            >
              <span className="font-mono text-[14px] font-semibold uppercase tracking-[0.08em]">
                Chat on WhatsApp
              </span>
              <span
                className="font-display text-lg leading-none transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>

          {/* Grounded institutional assurances */}
          <div className="flex items-center gap-x-8 gap-y-3 mt-12 flex-wrap border-t border-paper/20 pt-6">
            {[
              "Accra, Ghana",
              "No Student Logins Required",
              "Ghana Data Protection Compliant",
            ].map((tag) => (
              <span key={tag} className="folio text-paper/80">
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
