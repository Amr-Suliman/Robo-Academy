"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CTA() {
  return (
    <section
      dir="rtl"
      className="mx-auto mt-28 max-w-6xl px-6 pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden bg-ink px-7 py-14 text-right sm:px-12 sm:py-16 lg:px-16"
      >
        {/* Decorative pattern */}
        <div className="pointer-events-none absolute -left-8 -top-8 grid grid-cols-5 gap-2 opacity-25">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-orange"
            />
          ))}
        </div>

        {/* Glow */}
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-orange/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[12px] font-bold text-orange"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            ابدأ من الأساس
          </motion.span>

          <h2 className="font-display text-3xl font-bold leading-[1.4] text-cream sm:text-4xl lg:text-[2.7rem]">
            أول خطوة في البرمجة
            <br />
            <span className="text-orange">
              تبدأ بفهم الأساس صح.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl font-body text-[14px] leading-[2] text-cream/65 sm:text-[15px]">
            لو ابنك أو بنتك مهتمين بالبرمجة، بنساعدهم يبدأوا من المكان
            المناسب لمستواهم ومرحلتهم الدراسية، ويتعلموا بشكل عملي
            ومنظم بعيدًا عن الحفظ والتلقين.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 bg-orange px-7 py-4 font-ui text-[14px] font-bold text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-orange-deep"
            >
              تواصل معانا
              <span className="flex h-6 w-6 items-center justify-center bg-ink/20">
                <ArrowLeft
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </span>
            </Link>

            <Link
              href="/courses"
              className="group inline-flex items-center justify-center gap-2 font-ui text-[14px] font-semibold text-cream/70 transition-colors duration-300 hover:text-cream"
            >
              تعرف على المنهج
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Side detail */}
        <div className="absolute bottom-8 left-8 hidden text-left lg:block">
          <div className="font-display text-5xl font-black text-cream/5">
            ROBO
          </div>
          <div className="mt-1 font-ui text-[10px] tracking-[0.25em] text-cream/25">
            ACADEMY
          </div>
        </div>
      </motion.div>
    </section>
  );
}