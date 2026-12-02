import type { Metadata } from "next";

export const SITE_URL = "https://www.khijani.africa";
export const PORTAL_LOGIN_URL = "https://portal.khijani.africa/login";
export const STUDENT_APP_URL = "https://app.khijani.africa/join";
export const CONTACT_EMAIL = "khijaniafricaa@gmail.com";
export const WHATSAPP_NUMBER = "+233 53 537 8349";
export const WHATSAPP_E164 = "+233535378349";
export const WHATSAPP_URL = "https://wa.me/233535378349";

export const SITE_NAME = "Khijani Africa";
export const SITE_TITLE = "Khijani Africa: Critical Thinking for African Youth";
export const SITE_DESCRIPTION =
  "Real African dilemmas. Multiple perspectives. Hard decisions. No easy answers. Khijani builds critical thinkers through live classroom conundrums scored by the Khijani Index.";

export function buildPageMetadata({
  title,
  description,
  path,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  ogDescription?: string;
}): Metadata {
  const socialDescription = ogDescription ?? description;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: SITE_NAME,
      title,
      description: socialDescription,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
  };
}
