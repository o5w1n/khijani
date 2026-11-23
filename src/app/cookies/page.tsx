import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy — Khijani Africa",
  description:
    "How Khijani uses cookies and similar technologies across its website, portal, and student app.",
  path: "/cookies",
});

export default function CookiesPage() {
  return <LegalPage slug="cookies" kicker="§ Legal — Cookies" />;
}
