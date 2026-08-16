import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const socials = [
  {
    label: "فيسبوك",
    href: "https://www.facebook.com/share/14jBnsSrt9n",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
  {
    label: "إنستجرام",
    href: "https://instagram.com/robo.academy",
    svg: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    label: "لينكدإن",
    href: "https://linkedin.com/company/robo.academy",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6zM8.3 18.3H5.7V9.9h2.6v8.4zM7 8.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11.3 9.5h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2v4.1h-2.6V9.9h2.5v1.1h.1c.3-.6 1.2-1.4 2.5-1.4 2.7 0 3.1 1.8 3.1 4.1v4.6z" />
      </svg>
    ),
  },
  {
    label: "واتساب",
    href: "https://wa.me/201507580075",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.4-1.7a12 12 0 0 0 5.7 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.3-6.1-3.6-8.3zM12.1 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 1 1 8.4 4.7zm5.4-7.3c-.3-.2-1.7-.8-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.5-.7-2.5-1.3-3.5-3-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.6 5.6 4.9.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.1-1.3-.1-.2-.3-.3-.6-.4z" />
      </svg>
    ),
  },
];

const links = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "المدربين", href: "/instructors" },
  { label: "المنهج", href: "/courses" },
  { label: "تواصل معنا", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-28">
      {/* Main Footer */}
      <div className="mx-auto max-w-6xl px-6 pb-12">
        <div className="flex flex-col gap-12 border-t border-ink/10 pt-12 lg:flex-row lg:items-start lg:justify-between">
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-ink px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          {/* Socials */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {socials.map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink transition-all duration-300 hover:-translate-y-1 hover:bg-orange hover:text-cream"
                >
                  {svg}
                </a>
              ))}
            </div>

            <span className="font-ui text-[13px] font-medium text-cream/50">
              @robo.academy
            </span>
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="group flex items-center gap-4 bg-cream/5 py-2 pr-5 pl-2 transition-all duration-300 hover:bg-cream/10"
          >
            <span className="font-ui text-[13px] font-bold leading-tight text-cream">
              ابدأ معانا
              <br />
              وابني مستقبلك
            </span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-orange text-cream transition-transform duration-300 group-hover:-translate-x-1">
              <ArrowLeft size={16} />
            </span>
          </Link>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-6 max-w-6xl border-t border-cream/10 pt-5 text-center sm:text-right">
          <p className="font-ui text-[11px] text-cream/35">
            © {new Date().getFullYear()} Robo Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}