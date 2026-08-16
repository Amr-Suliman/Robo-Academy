"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import Image from "next/image";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-16">
      {/* نقط زخرفية - سطح المكتب بس */}
      <div className="pointer-events-none absolute right-8 top-5 hidden grid-cols-4 gap-2 lg:grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-orange/45" />
        ))}
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* النص - يمين */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          dir="rtl"
          className="text-right"
        >
          <motion.div variants={itemVariants}>
            <span className="mb-5 inline-flex items-center gap-2 border border-orange/25 bg-orange/10 px-4 py-2 font-ui text-[11px] font-bold text-orange-deep sm:text-[12.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              أكاديمية متخصصة في تعليم البرمجة 
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-[760px] font-heading text-[2.35rem] font-bold leading-[1.25] tracking-tight text-ink sm:text-5xl lg:text-[4rem] lg:leading-[1.18]"
          >
            نصنع مهندسي الغد
            <br />
            <span className="text-orange">من الإعدادية للثانوية.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-[610px] font-body text-[14px] leading-[1.95] text-ink-soft/80 sm:mt-6 sm:text-[16px]"
          >
            برامج عملية في الروبوتات والبرمجة والذكاء الاصطناعي لطلاب
            المرحلة الإعدادية والصفين الأول والثاني الثانوي — تعلّم
            تفاعلي يبني مهارات حقيقية بعيدًا عن الحفظ والتلقين.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-col items-stretch gap-4 sm:flex-row-reverse sm:justify-end"
          >
            <Link
              href="/contact"
              className="group relative flex w-full items-center justify-center gap-3 overflow-hidden bg-orange px-7 py-4 font-ui text-[14px] font-bold text-cream shadow-[0_14px_30px_-12px_rgba(194,97,31,0.6)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_-12px_rgba(194,97,31,0.7)] sm:w-auto"
            >
              <span className="absolute inset-y-0 -left-full w-1/3 skew-x-[-20deg] bg-white/20 transition-all duration-700 group-hover:left-[130%]" />
              <span className="relative">احجز مكانك دلوقتي</span>
              <span className="relative flex h-6 w-6 items-center justify-center bg-ink/15 transition-transform duration-300 group-hover:-translate-x-1">
                <ArrowLeft size={13} />
              </span>
            </Link>

            <Link
              href="/courses"
              className="group flex items-center justify-center gap-2 border-b border-ink/20 py-2.5 font-ui text-[14px] font-semibold text-ink/75 transition-all duration-300 hover:border-orange hover:text-orange sm:w-auto sm:justify-start"
            >
              شوف المسارات
              <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-7 flex items-center gap-3">
            <div className="flex flex-row-reverse">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-sand bg-[#3a4b46] font-ui text-[10px] font-bold text-cream">
                AR
              </span>
              <span className="-mr-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-sand bg-orange-deep font-ui text-[10px] font-bold text-cream">
                ML
              </span>
            </div>
            <p className="font-ui text-[12px] leading-relaxed text-ink-soft">
              <b className="font-heading text-[14px] text-ink">الدفعة التأسيسية</b>
              <br />
              بتنطلق سبتمبر الجاي
            </p>
          </motion.div>
        </motion.div>

        {/* الجزء البصري - شمال */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative mx-auto w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[500px]"
        >
          <div className="relative aspect-[0.92] w-full overflow-hidden rounded-[28px] border-[5px] border-cream bg-gradient-to-br from-[#d8c6a4] via-[#b98f57] to-[#8a5f34] shadow-[0_25px_70px_-25px_rgba(23,20,15,0.4)] sm:rounded-[32px]">
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-30">
              <g stroke="rgba(250,246,236,0.4)" strokeWidth="1.5" fill="none">
                <path d="M40 120 H140 V60" />
                <path d="M360 200 H260 V300 H320" />
                <path d="M50 380 H160 V420" />
              </g>
              <g fill="rgba(250,246,236,0.55)">
                <circle cx="140" cy="60" r="4" />
                <circle cx="320" cy="300" r="4" />
              </g>
            </svg>

            <div className="absolute inset-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative h-full w-full"
              >
                <Image
                  src="/images/hero/robot.jpg"
                  alt="Robo Academy Robot"
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -15, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.6, delay: 1, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute -left-3 -top-4 hidden max-w-[175px] rounded-[18px] rounded-br-none border-[1.5px] border-ink bg-cream px-4 py-3 font-heading text-[13px] font-bold leading-relaxed shadow-[0_20px_40px_-15px_rgba(23,20,15,0.35)] lg:block"
          >
            هاي! قادة المستقبل <span className="text-orange">جايين</span>...
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute -bottom-5 -right-5 hidden items-center gap-3 bg-ink px-5 py-4 text-cream shadow-[0_20px_40px_-15px_rgba(23,20,15,0.35)] lg:flex"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-orange">
              <Layers size={18} className="text-ink" />
            </div>
            <div>
              <div className="font-heading text-[17px] font-bold leading-none">
                ٣ مسارات
              </div>
              <div className="mt-1 font-ui text-[10.5px] opacity-65">
                كود · روبوتكس · AI
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}