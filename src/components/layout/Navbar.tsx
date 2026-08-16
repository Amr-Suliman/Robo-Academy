"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowLeft, Bot } from "lucide-react";
import type { NavLink } from "@/types";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";

const navLinks: NavLink[] = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "المدربين", href: "/instructors" },
  { label: "الكورسات", href: "/courses" },
  { label: "تواصل معنا", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-[100] border-b border-ink/10 bg-sand/80 backdrop-blur-2xl">
        <nav className="mx-auto flex h-[74px] max-w-7xl items-center px-6 lg:px-8">

          {/* ================= DESKTOP ================= */}
          <div className="hidden w-full items-center md:flex">

            {/* SOCIAL ICONS - FAR LEFT */}
            <div className="flex shrink-0 items-center gap-5">
              <a
                href="https://www.facebook.com/share/14jBnsSrt9n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  text-[#1877F2]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:scale-110
                "
              >
                <FaFacebook size={21} />
              </a>

              <a
                href="https://wa.me/201507580075"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  text-[#25D366]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:scale-110
                "
              >
                <FaWhatsapp size={22} />
              </a>
            </div>

            {/* NAVIGATION - CENTER */}
            <div
              dir="rtl"
              className="mx-auto flex items-center gap-9 lg:gap-11"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="
                    group
                    relative
                    py-3
                    font-ui
                    text-[15px]
                    font-semibold
                    text-ink/70
                    transition-colors
                    duration-300
                    hover:text-orange
                  "
                >
                  {link.label}

                  <span
                    className="
                      absolute
                      bottom-0
                      right-0
                      h-[2px]
                      w-full
                      origin-right
                      scale-x-0
                      rounded-full
                      bg-orange
                      transition-transform
                      duration-300
                      group-hover:scale-x-100
                    "
                  />
                </Link>
              ))}
            </div>

            {/* LOGO - FAR RIGHT */}
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-3"
            >
              <div className="flex h-10 w-10 -mt-2 -mr items-center justify-center text-orange transition-transform duration-300 group-hover:scale-110">
                <Bot
                  size={30}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-rotate-6"
                />
              </div>

              <div className="leading-none">
                <div>
                  <span className="font-display text-[21px] font-black tracking-tight text-ink">
                    Robo
                  </span>

                  <span className="ml-1 font-display text-[21px] font-black tracking-tight text-orange">
                    Academy
                  </span>
                </div>

                <p className="mt-1 text-[8px] font-bold tracking-[0.28em] text-ink/40">
                  LEARN • INNOVATE • LEAD
                </p>
              </div>
            </Link>
          </div>

          {/* ================= MOBILE ================= */}
          <div className="flex w-full items-center justify-between md:hidden">

            {/* HAMBURGER - FAR RIGHT */}
            <button
              onClick={() => setOpen(true)}
              aria-label="فتح القائمة"
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                text-ink
                transition-all
                duration-300
                hover:text-orange
              "
            >
              <Menu
                size={27}
                strokeWidth={1.8}
              />
            </button>

              {/* LOGO - FAR LEFT */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-9 w-9  -mt-2 items-center justify-center text-orange">
                <Bot
                  size={26}
                  strokeWidth={1.8}
                />
              </div>

              <div className="leading-none">
                <div>
                  <span className="font-display text-[19px] font-black tracking-tight text-ink">
                    Robo
                  </span>

                  <span className="ml-1 font-display text-[19px] font-black tracking-tight text-orange">
                    Academy
                  </span>
                </div>

                <p className="mt-1 text-[6px] font-bold tracking-[0.25em] text-ink/40">
                  LEARN • INNOVATE • LEAD
                </p>
              </div>
            </Link>

          </div>
        </nav>
      </header>

      {/* ================= OVERLAY ================= */}
      <div
        onClick={() => setOpen(false)}
        className={`
          fixed
          inset-0
          z-[200]
          bg-black/30
          backdrop-blur-[3px]
          transition-all
          duration-500
          md:hidden
          ${
            open
              ? "visible opacity-100"
              : "invisible opacity-0"
          }
        `}
      />

      {/* ================= SIDEBAR ================= */}
      <aside
        dir="rtl"
        className={`
          fixed
          right-0
          top-0
          z-[300]
          flex
          h-dvh
          w-[80vw]
          max-w-[420px]
          flex-col
          border-l
          border-ink/10
          bg-sand
          shadow-[-25px_0_70px_rgba(0,0,0,0.15)]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          md:hidden
          ${
            open
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* SIDEBAR HEADER */}
        <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-ink/10 px-6">

          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center text-orange">
              <Bot
                size={27}
                strokeWidth={1.8}
              />
            </div>

            <div className="leading-none">
              <div>
                <span className="font-display text-lg font-black text-ink">
                  Robo
                </span>

                <span className="ml-1 font-display text-lg font-black text-orange">
                  Academy
                </span>
              </div>

              <p className="mt-1 text-[7px] font-bold tracking-[0.22em] text-ink/40">
                LEARN • INNOVATE • LEAD
              </p>
            </div>
          </Link>

          <button
            onClick={() => setOpen(false)}
            aria-label="إغلاق القائمة"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              text-ink/70
              transition-all
              duration-300
              hover:rotate-90
              hover:text-orange
            "
          >
            <X
              size={24}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* SIDEBAR CONTENT */}
        <div className="flex flex-1 flex-col px-6 py-8">

          <p className="mb-5 text-[10px] font-bold tracking-[0.25em] text-orange">
            NAVIGATION
          </p>

          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`
                  group
                  flex
                  items-center
                  justify-between
                  py-5
                  font-ui
                  text-[17px]
                  font-semibold
                  text-ink
                  transition-all
                  duration-300
                  hover:pr-2
                  hover:text-orange
                  ${
                    index !== navLinks.length - 1
                      ? "border-b border-ink/10"
                      : ""
                  }
                `}
              >
                <span>{link.label}</span>

                <ArrowLeft
                  size={18}
                  className="
                    text-ink/25
                    transition-all
                    duration-300
                    group-hover:-translate-x-1
                    group-hover:text-orange
                  "
                />
              </Link>
            ))}
          </div>

          {/* SOCIAL */}
          <div className="mt-auto">

            <div className="mb-6 h-px bg-ink/10" />

            <p className="mb-4 text-xs font-medium text-ink/45">
              تابع Robo Academy
            </p>

            <div className="flex items-center gap-6">

              <a
                href="https://www.facebook.com/share/14jBnsSrt9n"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="
                  text-[#1877F2]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:scale-110
                "
              >
                <FaFacebook size={25} />
              </a>

              <a
                href="https://wa.me/201507580075"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="
                  text-[#25D366]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:scale-110
                "
              >
                <FaWhatsapp size={26} />
              </a>

            </div>

            <p className="mt-6 text-[10px] text-ink/30">
              LEARN • INNOVATE • LEAD
            </p>

          </div>
        </div>
      </aside>
    </>
  );
}