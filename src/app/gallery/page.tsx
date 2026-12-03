import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import GalleryExperience from "@/components/GalleryExperience";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Journey & Photo Archive — Khijani Africa",
  description:
    "Interactive photo archive from Khijani's Kasabisa Pitch, Hult Prize Ghana Nationals 2026, and Accra classroom pilots.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-16 bg-paper">
        <GalleryExperience />
      </main>
    </>
  );
}
