import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import { GALLERY_CHAPTERS } from "@/lib/gallery";
import { buildPageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return GALLERY_CHAPTERS.map((chapter) => ({ slug: chapter.id }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const chapter = GALLERY_CHAPTERS.find((c) => c.id === params.slug);
  if (!chapter) {
    return buildPageMetadata({
      title: "Gallery — Khijani Africa",
      description: "Photos from Khijani's Accra classroom pilots.",
      path: "/gallery",
    });
  }
  return buildPageMetadata({
    title: `${chapter.title} (${chapter.period}) — Khijani Africa`,
    description: chapter.summary,
    path: `/gallery/${chapter.id}`,
  });
}

export default function ChapterGalleryPage({
  params,
}: {
  params: { slug: string };
}) {
  const chapter = GALLERY_CHAPTERS.find((c) => c.id === params.slug);
  if (!chapter) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main id="main-content" className="bg-paper pt-28 md:pt-36">
        <div className="max-w-[1360px] mx-auto px-6 md:px-12 pb-24 space-y-14">
          <header className="pb-8 hairline-b space-y-6">
            <Link
              href="/#pilots"
              className="inline-flex min-h-[40px] items-center font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-green hover:text-terra-ink transition-colors"
            >
              ← Back to homepage
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="folio text-terra-ink mb-3">
                  {chapter.num} — {chapter.period}
                </p>
                <h1
                  className="font-display font-bold text-ink leading-[1.03] text-balance"
                  style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
                >
                  {chapter.title}
                </h1>
              </div>
              <p className="lg:col-span-5 text-[17px] text-ink-soft leading-[1.65]">
                {chapter.summary}
              </p>
            </div>
          </header>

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
                    priority={idx === 0}
                    quality={80}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 pt-3 hairline-t mt-3">
                  <span className="text-[14px] italic text-ink-faint">
                    {photo.caption}
                  </span>
                  <span className="folio text-ink-faint shrink-0">
                    {chapter.num}.{idx + 1}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
