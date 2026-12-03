import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import {
  CONTACT_EMAIL,
  PORTAL_LOGIN_URL,
  STUDENT_APP_URL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/site";

const footerLinks: Record<string, { label: string; href: string; external?: boolean }[]> = {
  Platform: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Book a Walkthrough", href: "/demo" },
    { label: "Teacher & Admin Log in", href: PORTAL_LOGIN_URL, external: true },
    { label: "Enter your class code", href: STUDENT_APP_URL, external: true },
  ],
  Resources: [
    { label: "Conundrums", href: "/#conundrums" },
    { label: "Our Journey", href: "/#pilots" },
    { label: "Questions", href: "/#faq" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-green-deep text-paper">
      <div className="relative z-20 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 pb-14 border-b border-paper/15">
          {/* Colophon + direct contact */}
          <div className="sm:col-span-2 md:col-span-1 space-y-5">
            <Link href="/" className="inline-flex min-h-[40px] items-center">
              <BrandMark variant="dark" />
            </Link>
            <p className="text-[16px] italic text-paper/80 leading-[1.65] max-w-[260px]">
              Structured critical thinking lessons and Cascade Games for
              African classrooms.
            </p>
            <div className="space-y-1 text-[14px]">
              <p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[40px] items-center text-gold font-medium underline underline-offset-4 decoration-gold/50 hover:text-paper hover:decoration-paper"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center text-paper/85 hover:text-gold"
                >
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
              </p>
            </div>
          </div>

          {/* Link departments */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="folio text-gold mb-3">{group}</p>
              <ul className="space-y-0.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        className="inline-flex min-h-[40px] items-center text-[14px] text-paper/85 hover:text-gold hover:italic transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[40px] items-center text-[14px] text-paper/85 hover:text-gold hover:italic transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Imprint line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-4">
          <p className="text-[14px] italic text-paper/70">
            © {new Date().getFullYear()} Khijani Africa. All rights reserved.
          </p>
          <p className="folio text-paper/70">Accra, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
