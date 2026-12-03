"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PhantomGallery from "@/components/ui/cue-phantom-infinite-gallery";
import { PHANTOM_GALLERY_ITEMS } from "@/lib/gallery";

export default function GalleryExperience() {
  const [initialChapterId, setInitialChapterId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      setInitialChapterId(hash || undefined);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <div className="relative w-full">
      <PhantomGallery
        items={PHANTOM_GALLERY_ITEMS}
        initialChapterId={initialChapterId}
      />

      {/* Minimal floating editorial controls over the infinite canvas */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 p-4 md:p-6 flex items-center justify-between gap-4">
        <Link
          href="/#pilots"
          className="pointer-events-auto inline-flex min-h-[40px] items-center px-4 bg-paper/95 backdrop-blur-sm border border-ink/15 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-green hover:border-green-deep hover:text-terra-ink transition-colors"
        >
          ← Back to homepage
        </Link>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 md:bottom-6 z-20 flex justify-center px-4">
        <p className="bg-paper/95 backdrop-blur-sm border border-ink/15 px-4 py-1.5 folio text-green text-center">
          Drag to explore — hold to zoom — click any frame
        </p>
      </div>
    </div>
  );
}
