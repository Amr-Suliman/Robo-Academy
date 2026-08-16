"use client";

import Image from "next/image";
import type { Instructor } from "@/types";
import { FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function InstructorCard({
  name,
  role,
  bio,
  image,
  linkedin,
  facebook,
  whatsapp,
}: Instructor) {
  return (
    <article className="group flex w-[280px] shrink-0 flex-col overflow-hidden border border-ink/10 bg-cream shadow-[0_20px_50px_-30px_rgba(23,20,15,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(23,20,15,0.45)] sm:w-auto">
      {/* Image */}
      <div className="relative aspect-[4/4.5] overflow-hidden bg-ink">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 280px, (max-width: 1024px) 45vw, 280px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/80 to-transparent" />

        {/* Social */}
        <div
          dir="ltr"
          className="absolute bottom-4 left-4 flex gap-2"
        >
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} LinkedIn`}
            className="flex h-9 w-9 items-center justify-center bg-cream/95 text-ink transition-all duration-300 hover:bg-orange hover:text-cream"
          >
            <FaLinkedinIn size={15} />
          </a>

          <a
            href={facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} Facebook`}
            className="flex h-9 w-9 items-center justify-center bg-cream/95 text-ink transition-all duration-300 hover:bg-[#1877F2] hover:text-white"
          >
            <FaFacebookF size={15} />
          </a>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} WhatsApp`}
            className="flex h-9 w-9 items-center justify-center bg-cream/95 text-ink transition-all duration-300 hover:bg-[#25D366] hover:text-white"
          >
            <FaWhatsapp size={17} />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 text-right" dir="rtl">
        <h3 className="font-display text-xl font-bold text-ink">
          {name}
        </h3>

        <p className="mt-1.5 font-ui text-[12px] font-bold text-orange-deep">
          {role}
        </p>

        <div className="my-4 h-px w-full bg-ink/10" />

        <p className="font-body text-[13.5px] leading-[1.9] text-ink-soft/80">
          {bio}
        </p>
      </div>
    </article>
  );
}