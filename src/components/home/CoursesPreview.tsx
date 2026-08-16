"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { courses } from "@/data/courses";
import CourseCard from "@/components/courses/CourseCard";

export default function CoursesPreview() {
  return (
    <section
      dir="rtl"
      className="mx-auto mt-28 max-w-6xl px-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
      >
        <div>
          <span className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[13px] font-bold text-orange-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            مسارات Robo Academy
          </span>

          <h2 className="font-display text-3xl font-bold leading-[1.3] text-ink sm:text-4xl">
            البداية الصح في البرمجة،
            <br />
            <span className="text-orange">
              بتفرق في اللي بعدها.
            </span>
          </h2>

          <p className="mt-4 max-w-xl font-body text-[14px] leading-loose text-ink-soft/75 sm:text-[15px]">
            بنساعد الطالب يفهم البرمجة من الأساس، ويطور طريقة تفكيره
            ومهاراته خطوة بخطوة من خلال مسارات مناسبة لسنّه ومستواه.
          </p>
        </div>

        <Link
          href="/courses"
          className="group flex shrink-0 items-center gap-2.5 border-b-[1.5px] border-ink pb-1 font-ui text-[15px] font-bold text-ink transition-colors duration-300 hover:border-orange hover:text-orange"
        >
          استكشف المسارات
          <ArrowLeft
            size={15}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </Link>
      </motion.div>

      {/* Courses */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: 0.7,
          delay: 0.1,
        }}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {courses.map((course) => (
          <CourseCard
            key={course.slug}
            {...course}
          />
        ))}
      </motion.div>
    </section>
  );
}