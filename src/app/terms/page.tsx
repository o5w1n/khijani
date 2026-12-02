import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service — Khijani Africa",
  description: "The terms that govern your use of the Khijani website.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage slug="terms" kicker="§ Legal — Terms" />;
}
