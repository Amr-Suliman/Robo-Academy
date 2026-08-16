import type { Course } from "@/types";

import {
  Code,
  Cpu,
  Brain,
  Sparkles,
} from "lucide-react";

const icons = {
  code: Code,
  cpu: Cpu,
  brain: Brain,
  sparkles: Sparkles,
};

export default function CourseCard({ title, description, icon, level }: Course) {
  const Icon = icons[icon];

  return (
    <div className="flex flex-col gap-4 rounded-[20px] border border-ink/10 bg-cream p-6 shadow-[0_20px_50px_-30px_rgba(23,20,15,0.35)] transition-transform hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-orange/12 text-orange-deep">
          <Icon size={20} />
        </div>
        <span className="rounded-full bg-ink/8 px-3 py-1 font-ui text-[11px] font-semibold text-ink-soft">
          {level}
        </span>
      </div>
      <div>
        <h4 className="font-display text-lg font-bold text-ink">{title}</h4>
        <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft/80">
          {description}
        </p>
      </div>
    </div>
  );
}