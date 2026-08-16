import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  Sparkles,
  LockKeyhole,
} from "lucide-react";

const availableCourses = [
  {
    title: "البرمجة لأولى ثانوي",
    subtitle: "ابدأ صح وابني أساس قوي",
    description:
      "مسار عملي يساعد الطالب يفهم أساسيات البرمجة والتفكير المنطقي، ويبدأ يكتب كود بنفسه خطوة بخطوة.",
    image: "/images/courses/first-secondary.jpg",
    href: "/courses/first-secondary",
    badge: "متاح الآن",
  },
  {
    title: "البرمجة لتانية ثانوي",
    subtitle: "طوّر مستواك وابني مشاريع",
    description:
      "نكمل مع الطالب بشكل أعمق، ونحوّل اللي اتعلمه إلى تطبيق ومشاريع تساعده يفهم البرمجة بشكل عملي.",
    image: "/images/courses/second-secondary.jpg",
    href: "/courses/second-secondary",
    badge: "متاح الآن",
  },
];

const comingSoonCourses = [
  {
    title: "البرمجة للمرحلة الإعدادية",
    subtitle: "البداية الصح من بدري",
    image: "/images/courses/preparatory.jpg",
  },
  {
    title: "البرمجة للأطفال",
    subtitle: "أول خطوة في عالم التكنولوجيا",
    image: "/images/courses/kids.jpg",
  },
];

export default function CoursesPage() {
  return (
    <main>
      <Navbar />

      {/* ================= HERO ================= */}
      <section
        dir="rtl"
        className="mx-auto max-w-6xl px-6 pb-8 pt-14 sm:pt-20"
      >
        <div className="max-w-3xl">
          <span className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[13px] font-bold text-orange-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            برامج Robo Academy
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.3] text-ink sm:text-5xl lg:text-[4rem]">
            البرمجة تبدأ من
            <br />
            <span className="text-orange">المرحلة الصح.</span>
          </h1>

          <p className="mt-6 max-w-2xl font-body text-[16px] leading-loose text-ink-soft/80 sm:text-[17px]">
            برامجنا مصممة حسب المرحلة العمرية ومستوى الطالب، عشان
            يبدأ من الأساس الصح ويفضل يتطور خطوة بخطوة من غير ضغط
            أو تعقيد.
          </p>
        </div>
      </section>

      {/* ================= AVAILABLE ================= */}
      <section
        dir="rtl"
        className="mx-auto mt-12 max-w-6xl px-6"
      >
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="font-ui text-[12px] font-bold text-orange">
              متاح حاليًا
            </span>

            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              ابدأ رحلتك
            </h2>
          </div>

          <div className="hidden items-center gap-2 font-ui text-xs text-ink/45 sm:flex">
            <span className="h-2 w-2 rounded-full bg-orange" />
            الحجز مفتوح
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {availableCourses.map((course) => (
            <Link
              key={course.title}
              href={course.href}
              className="group relative overflow-hidden border border-ink/10 bg-cream shadow-[0_15px_50px_-30px_rgba(23,20,15,0.3)] transition-all duration-500 hover:-translate-y-2 hover:border-orange/30 hover:shadow-[0_25px_60px_-30px_rgba(194,97,31,0.35)]"
            >
              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                {/* Badge */}
                <div className="absolute right-5 top-5 flex items-center gap-2 bg-orange px-3 py-1.5 font-ui text-[11px] font-bold text-cream">
                  <span className="h-1.5 w-1.5 rounded-full bg-cream" />
                  {course.badge}
                </div>

                {/* Bottom image text */}
                <div className="absolute bottom-5 right-5 left-5">
                  <p className="font-ui text-xs font-semibold text-white/70">
                    {course.subtitle}
                  </p>

                  <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                    {course.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7">
                <p className="font-body text-[14px] leading-loose text-ink-soft/75 sm:text-[15px]">
                  {course.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="font-ui text-sm font-bold text-ink">
                    تعرف على البرنامج
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center bg-orange text-cream transition-transform duration-300 group-hover:-translate-x-1">
                    <ArrowLeft size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= COMING SOON ================= */}
      <section
        dir="rtl"
        className="mx-auto mt-24 max-w-6xl px-6 pb-8"
      >
        <div className="mb-8">
          <span className="font-ui text-[12px] font-bold text-orange">
            قريبًا
          </span>

          <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            ولسه البداية مكملة
          </h2>

          <p className="mt-3 max-w-xl font-body text-[14px] leading-loose text-ink-soft/70">
            بنجهز برامج جديدة لمراحل عمرية أصغر، عشان تكون تجربة
            تعلم البرمجة متاحة من البداية وبشكل مناسب لكل سن.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {comingSoonCourses.map((course) => (
            <div
              key={course.title}
              className="group relative overflow-hidden border border-ink/10 bg-ink"
            >
              {/* Image */}
              <div className="relative aspect-[16/9]">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover opacity-40 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-50"
                />

                <div className="absolute inset-0 bg-ink/40" />

                {/* Center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center border border-white/20 bg-white/10 text-orange backdrop-blur-sm">
                    <LockKeyhole size={19} />
                  </div>

                  <div className="mt-4 flex items-center gap-2 font-ui text-[11px] font-bold text-orange">
                    <Sparkles size={13} />
                    قريبًا
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {course.title}
                  </h3>

                  <p className="mt-2 font-body text-xs text-white/60">
                    {course.subtitle}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                <span className="font-ui text-xs text-white/50">
                  سيتم الإعلان عن التفاصيل قريبًا
                </span>

                <Clock3
                  size={16}
                  className="text-orange"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section
        dir="rtl"
        className="mx-auto mt-24 max-w-6xl px-6 pb-24"
      >
        <div className="relative overflow-hidden bg-ink px-7 py-12 text-center sm:px-12">
          {/* Decorative */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-orange/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-orange/10 blur-3xl" />

          <div className="relative">
            <span className="font-ui text-xs font-bold text-orange">
              مش عارف تبدأ منين؟
            </span>

            <h2 className="mt-3 font-display text-2xl font-bold text-cream sm:text-3xl">
              خلينا نساعدك تختار البداية المناسبة.
            </h2>

            <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-loose text-cream/60">
              تواصل معانا واعرف البرنامج الأنسب لسن الطالب ومستواه
              الحالي.
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-3 bg-orange px-7 py-3.5 font-ui text-sm font-bold text-cream transition-all duration-300 hover:-translate-y-1"
            >
              تواصل معنا

              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}