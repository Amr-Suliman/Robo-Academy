"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Users, Brain, Rocket } from "lucide-react";

const points = [
  {
    icon: Brain,
    text: "نبني أساسًا قويًا في البرمجة والتفكير المنطقي من الصغر",
  },
  {
    icon: Rocket,
    text: "نتعلم من خلال التطبيق والمشروعات، مش الحفظ والتلقين",
  },
  {
    icon: Users,
    text: "بيئة تعليمية تناسب الأطفال وطلاب الإعدادي والثانوي",
  },
];

export default function AboutPreview() {
  return (
    <section className="mx-auto mt-28 max-w-6xl px-6">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

        {/* الجزء البصري */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-[32px] border-[6px] border-cream bg-gradient-to-br from-ink via-ink-soft to-ink shadow-[0_20px_50px_-20px_rgba(23,20,15,0.35)]">

            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full opacity-40"
            >
              <g
                stroke="rgba(224,122,52,0.5)"
                strokeWidth="1.5"
                fill="none"
              >
                <circle cx="200" cy="200" r="70" />
                <circle
                  cx="200"
                  cy="200"
                  r="120"
                  strokeDasharray="4 8"
                />
                <path d="M200 60 V130 M200 270 V340 M60 200 H130 M270 200 H340" />
              </g>

              <g fill="#e07a34">
                <circle cx="200" cy="60" r="4" />
                <circle cx="200" cy="340" r="4" />
                <circle cx="60" cy="200" r="4" />
                <circle cx="340" cy="200" r="4" />
              </g>
            </svg>

            {/* ممكن تحط صورة هنا بعدين */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-5xl font-black text-cream">
                  Robo
                </div>
                <div className="mt-1 font-ui text-sm tracking-[0.25em] text-orange">
                  ACADEMY
                </div>
              </div>
            </div>
          </div>

          {/* Badge */}
          <div className="absolute -bottom-6 -right-6 flex items-center gap-3 rounded-[18px] bg-orange px-5 py-4 text-cream shadow-[0_20px_50px_-20px_rgba(23,20,15,0.35)]">
            <div className="font-display text-xl font-bold leading-none">
              ٤+
            </div>

            <div className="font-ui text-[11px] leading-tight opacity-90">
              مراحل عمرية
              <br />
              من الأطفال للثانوي
            </div>
          </div>
        </motion.div>

        {/* النص */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
            delay: 0.1,
          }}
          dir="rtl"
          className="order-1 text-right lg:order-2"
        >
          {/* Label */}
          <span className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[13px] font-bold text-orange-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            عن Robo Academy
          </span>

          {/* Heading */}
          <h2 className="font-display text-3xl font-bold leading-[1.35] text-ink sm:text-4xl">
            بنعلّم البرمجة
            <br />
            <span className="text-orange">
              بطريقة تبني عقل يفكر.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl font-body text-[16px] leading-loose text-ink-soft/85">
            في Robo Academy، هدفنا مش إن الطالب يحفظ كود أو يخلص
            مجموعة دروس. إحنا بنساعد الأطفال وطلاب الإعدادي والثانوي
            يفهموا البرمجة من أساسها، ويطوروا طريقة تفكيرهم في حل
            المشكلات، من خلال تجربة تعليمية عملية ومناسبة لكل مرحلة
            عمرية.
          </p>

          <p className="mt-4 max-w-xl font-body text-[16px] leading-loose text-ink-soft/85">
            بنبدأ مع الطالب من مستواه، ونكبر معاه خطوة بخطوة؛ من
            أول مبادئ البرمجة والتفكير المنطقي، لحد بناء مشروعات
            حقيقية واكتشاف المجال اللي يناسبه.
          </p>

          {/* Points */}
          <div className="mt-8 flex flex-col gap-4">
            {points.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange-deep">
                  <Icon size={17} />
                </div>

                <p className="font-ui text-[14px] font-medium leading-relaxed text-ink-soft sm:text-[15px]">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-2.5 border-b-[1.5px] border-ink pb-1 font-ui text-[15px] font-bold text-ink transition-colors hover:border-orange hover:text-orange"
          >
            اعرف أكتر عن رؤيتنا

            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}