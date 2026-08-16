"use client";

import { motion } from "framer-motion";
import { GraduationCap, Lightbulb, Target } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    title: "تعلّم",
    desc: "ابنِ مهارة تقنية حقيقية",
  },
  {
    icon: Lightbulb,
    title: "ابتكار",
    desc: "اصنع حاجة ليها قيمة فعلاً",
  },
  {
    icon: Target,
    title: "قيادة",
    desc: "اعمل تأثير من دلوقتي",
  },
];

export default function TrackStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-ink/10 bg-ink/10 px-6 sm:grid-cols-3 sm:px-6"
    >
      {items.map(({ icon: Icon, title, desc }) => (
        <div
          key={title}
          className="flex items-center gap-3.5 bg-cream px-6 py-6"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-orange/15 text-orange-deep">
            <Icon size={20} />
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-ink">
              {title}
            </h4>
            <p className="mt-0.5 font-body text-[13px] text-ink-soft/75">
              {desc}
            </p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}