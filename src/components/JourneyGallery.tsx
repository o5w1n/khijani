"use client";

import { ArcGallery } from "@/components/ui/arc-gallery";
import { ARC_GALLERY_ITEMS } from "@/lib/gallery";

export default function JourneyGallery() {
  return (
    <ArcGallery
      id="pilots"
      items={ARC_GALLERY_ITEMS}
      mode="scroll"
      curve={0.9}
      split={0.7}
      parallax={1}
      ratio={1.35}
      radius={0}
      accent="#11482a"
      ink="#43493f"
      titleWeight={700}
      captionWeight={400}
      className="bg-paper"
    >
      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 pt-20 md:pt-24 pointer-events-none">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-5 hairline-b">
          <div>
            <p className="folio text-green mb-2">Our Journey</p>
            <h2
              className="font-display font-bold text-ink leading-[1.05]"
              style={{ fontSize: "clamp(32px, 4.5vw, 52px)" }}
            >
              How our team <span className="italic font-medium">got here.</span>
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            <p className="text-[16px] text-ink-soft leading-[1.7] max-w-[44ch] sm:text-right">
              From our first classroom pilots in Accra to Hult Prize Ghana 2026
              and the Kasabisa Pitch, here is how we have built Khijani
              together.
            </p>
            {/* <p className="folio text-green">
              Scroll to browse — tap any frame to view the gallery
            </p> */}
          </div>
        </div>
      </div>
    </ArcGallery>
  );
}
