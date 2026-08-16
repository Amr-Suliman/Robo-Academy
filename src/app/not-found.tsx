import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sand px-6"
    >
      {/* Decorative dots */}
      <div className="pointer-events-none absolute right-8 top-10 grid grid-cols-4 gap-2 opacity-40">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-orange"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-xl text-center">
        {/* 404 */}
        <div className="font-display text-[110px] font-extrabold leading-none tracking-tight text-ink sm:text-[150px]">
          4<span className="text-orange">0</span>4
        </div>

        <div className="mx-auto mt-2 h-1 w-16 bg-orange" />

        <h1 className="mt-8 font-display text-3xl font-bold text-ink sm:text-4xl">
          الصفحة مش موجودة
        </h1>

        <p className="mx-auto mt-4 max-w-md font-body text-[15px] leading-8 text-ink-soft/75 sm:text-[16px]">
          يبدو إن الصفحة اللي بتدور عليها مش موجودة أو اتنقلت لمكان تاني.
        </p>

        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-3 bg-orange px-7 py-4 font-ui text-[15px] font-bold text-cream shadow-[0_15px_30px_-12px_rgba(194,97,31,0.55)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_35px_-12px_rgba(194,97,31,0.65)]"
        >
          <span>العودة للرئيسية</span>

          <span className="flex h-6 w-6 items-center justify-center bg-ink/15 transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={14} />
          </span>
        </Link>
      </div>

      {/* Bottom decoration */}
      <div className="pointer-events-none absolute bottom-8 left-8 hidden opacity-30 sm:block">
        <div className="h-24 w-24 border-l border-b border-orange" />
      </div>
    </main>
  );
}