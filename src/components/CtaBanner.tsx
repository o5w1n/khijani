"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="relative bg-green-deep overflow-x-clip">
      <div className="kente-rule" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none bg-noise opacity-25" aria-hidden="true" />

      {/* Right-edge brand watermark spanning CTA into Footer */}
      <div
        className="hidden sm:block absolute top-[-60px] right-[-140px] md:right-[-110px] z-[15] pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src="/images/footer-mark.png"
          alt=""
          width={960}
          height={960}
          quality={75}
          sizes="(max-width: 768px) 760px, 960px"
          className="h-[720px] md:h-[920px] w-auto object-contain opacity-20"
        />
      </div>

      <div className="relative z-20 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 py-24 md:py-28">
        <Reveal y={24} duration={0.65} className="max-w-[760px]">
          <h2
            className="font-display font-bold text-paper leading-[1.06] text-balance mb-6"
            style={{ fontSize: "clamp(34px, 5.5vw, 64px)" }}
          >
            See how Khijani works in{" "}
            <span className="italic font-medium">your classroom.</span>
          </h2>
          <p className="text-paper/85 text-[17px] leading-[1.7] mb-10 max-w-[560px]">
            A 30-minute walkthrough for your leadership or teaching team.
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

        </Reveal>
      </div>
    </section>
  );
}
