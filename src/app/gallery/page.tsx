import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import { GALLERY_CHAPTERS } from "@/lib/gallery";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Classroom Pilots & Gallery — Khijani Africa",
  description:
    "Photos from Khijani's Kasabisa Pitch, Hult Prize Ghana Nationals 2026, and Accra classroom pilots.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-paper pt-28 md:pt-36">
        <div className="max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 pb-24 space-y-16">
          {/* Header */}
          <header className="pb-10 hairline-b space-y-6">
            <Link
              href="/#pilots"
              className="inline-flex min-h-[40px] items-center font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-green hover:text-terra-ink transition-colors"
            >
              ← Back to homepage
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="folio text-green mb-3">Pilots &amp; Photo Archive</p>
                <h1
                  className="font-display font-bold text-ink leading-[1.03] text-balance"
                  style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
                >
                  Tested in real Accra{" "}
                  <span className="italic font-medium">classrooms.</span>
                </h1>
              </div>
              <p className="lg:col-span-5 text-[17px] text-ink-soft leading-[1.65]">
                Frames from Kasabisa Pitch, Hult Prize Ghana Nationals 2026, and our two classroom pilots in Accra.
              </p>
            </div>
          </header>

          {/* Grouped photo collections (without category headings printed on page) */}
          <div className="space-y-16">
            {GALLERY_CHAPTERS.map((chapter, groupIdx) => (
              <section
                key={chapter.id}
                id={chapter.id}
                aria-label={chapter.title}
                className={`scroll-mt-28 ${groupIdx > 0 ? "pt-12 hairline-t" : ""}`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 items-start">
                  {chapter.photos.map((photo, idx) => (
                    <figure key={photo.src}>
                      <div
                        className={`relative w-full ${photo.aspect} overflow-hidden bg-paper-deep`}
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          priority={groupIdx === 0 && idx < 3}
                          decoding="async"
                          quality={72}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 460px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="flex items-baseline justify-between gap-4 pt-3 hairline-t mt-3">
                        <span className="text-[14px] italic text-ink-faint">
                          {photo.caption}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
