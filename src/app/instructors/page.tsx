import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  GraduationCap,
  MessageCircle,
  Trophy,
  Award,
  Users,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";

const instructors = [
  {
    name: "عمرو الجوهري",
    role: "شريك مؤسس",
    title: "Full-Stack Developer",
    image: "/images/instructors/amr.jpg",

    bio: "طالب Computer Science ومطور Full-Stack، مهتم بتطوير تطبيقات الويب وبناء المنتجات الرقمية. شارك في مسابقات وهاكاثونات، إلى جانب مشاركته في أنشطة طلابية مرتبطة بالبرمجة والتكنولوجيا.",

    experience:
      "خلال رحلته الجامعية، شارك في تعليم ومساعدة طلاب أصغر منه في بداية طريقهم مع البرمجة، وهو ما كان من الدوافع الأساسية وراء تأسيس Robo Academy.",

    hackathon: {
      title: "Hackathon بنها",
      note: "مشاركة والحصول على جائزة ومكافأة خلال المنافسة.",
    },

    links: {
      linkedin: "YOUR_AMR_LINKEDIN",
      facebook: "YOUR_AMR_FACEBOOK",
      whatsapp: "YOUR_AMR_WHATSAPP",
    },
  },

  {
    name: "محمد المليجي",
    role: "شريك مؤسس",
    title: "AI & ML Engineer",
    image: "/images/instructors/muhmmed.jpg",

    bio: "طالب Computer Science وAI & ML Engineer، مهتم بالذكاء الاصطناعي وتطبيقاته وبناء حلول تعتمد على البيانات والتعلم الآلي. شارك في مسابقات وهاكاثونات، إلى جانب نشاطه في المجال التقني والطلابي.",

    experience:
      "كانت له تجربة في مساعدة وتعليم طلاب أصغر منه داخل الأنشطة الطلابية، وساعدته التجربة على تطوير أسلوب مبسط في شرح المفاهيم التقنية وربطها بالتطبيق.",

    hackathon: {
      title: "Hackathon الزقازيق",
      note: "مشاركة والحصول على جائزة ومكافأة خلال المنافسة.",
    },

    links: {
      linkedin: "YOUR_MOHAMED_LINKEDIN",
      facebook: "YOUR_MOHAMED_FACEBOOK",
      whatsapp: "YOUR_MOHAMED_WHATSAPP",
    },
  },
];

export default function InstructorsPage() {
  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section
        dir="rtl"
        className="relative mx-auto max-w-6xl overflow-hidden px-6 pb-10 pt-10 sm:pb-14 sm:pt-16"
      >
        {/* subtle dot-grid, contained so it never overflows on small screens */}
        <div
          className="pointer-events-none absolute -left-10 top-4 h-40 w-40 opacity-[0.35] sm:h-56 sm:w-56"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(23,20,15,0.18) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />

        <div className="relative max-w-3xl">
          <span className="mb-5 inline-flex items-center gap-2 border border-ink/10 bg-cream px-4 py-2 font-ui text-[12px] font-bold text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            الطالبان اللي أسّسا Robo Academy
          </span>

          <h1 className="font-display text-[2.15rem] font-bold leading-[1.25] text-ink sm:text-5xl lg:text-[3.6rem]">
            عمرو الجوهري
            <br />
            <span className="text-orange">ومحمد المليجي</span>
          </h1>

          <p className="mt-6 max-w-2xl font-body text-[15px] leading-[1.9] text-ink-soft/75 sm:text-[17px] sm:leading-[2]">
            طالبا Computer Science ومؤسسا Robo Academy، بدأنا الفكرة من
            تجربتنا في التعلم والمشاريع والمسابقات والأنشطة الطلابية، بهدف
            تقديم أساس قوي وواضح للطلاب المهتمين بالبرمجة والتكنولوجيا.
          </p>
        </div>
      </section>

      {/* FOUNDERS */}
      <section dir="rtl" className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2">
          {instructors.map((instructor) => (
            <article
              key={instructor.name}
              className="group overflow-hidden border border-ink/10 bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-35px_rgba(23,20,15,0.45)]"
            >
              {/* IMAGE — portrait crop so the person reads clearly on a phone */}
              <div className="relative aspect-[3/4] overflow-hidden bg-ink sm:aspect-[4/3.5]">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-5 right-5 left-5 sm:bottom-6 sm:right-6 sm:left-auto">
                  <p className="font-ui text-[12px] font-bold text-orange">
                    {instructor.role} — {instructor.title}
                  </p>

                  <h2 className="mt-2 font-display text-[1.6rem] font-bold text-white sm:text-3xl">
                    {instructor.name}
                  </h2>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-6 sm:p-7">
                <p className="font-body text-[14px] leading-[1.9] text-ink-soft/80 sm:leading-[2]">
                  {instructor.bio}
                </p>

                <div className="my-5 h-px bg-ink/10" />

                <div className="flex gap-3">
                  <GraduationCap
                    size={19}
                    strokeWidth={1.7}
                    className="mt-1 shrink-0 text-orange"
                  />

                  <p className="font-body text-[13px] leading-[1.8] text-ink-soft/70">
                    {instructor.experience}
                  </p>
                </div>

                {/* SOCIALS */}
                <div className="mt-6 flex items-center justify-between">
                  <div dir="ltr" className="flex items-center gap-2">
                    <a
                      href={instructor.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn - ${instructor.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink-soft transition-all duration-300 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
                    >
                      <FaLinkedinIn size={13} />
                    </a>

                    <a
                      href={instructor.links.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Facebook - ${instructor.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink-soft transition-all duration-300 hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white"
                    >
                      <FaFacebookF size={13} />
                    </a>

                    <a
                      href={instructor.links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp - ${instructor.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink-soft transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
                    >
                      <FaWhatsapp size={15} />
                    </a>
                  </div>

                  <span className="font-ui text-[12px] font-bold text-ink/35">
                    {instructor.hackathon.title.split(" ")[0] === "Hackathon"
                      ? "شارك في هاكاثون"
                      : ""}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section dir="rtl" className="mx-auto mt-20 max-w-6xl px-6 sm:mt-28">
        <div className="border-y border-ink/10 py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
            <div>
              <h2 className="font-display text-[1.7rem] font-bold leading-[1.35] text-ink sm:text-4xl">
                خبرة اتبنت من
                <br />
                <span className="text-orange">التجربة والممارسة.</span>
              </h2>

              <p className="mt-5 max-w-md font-body text-[14px] leading-[1.9] text-ink-soft/70 sm:leading-[2]">
                بجانب الدراسة، كان جزء كبير من رحلتنا خارج قاعات المحاضرات؛
                من المشاركة في المسابقات والهاكاثونات إلى المشاريع والأنشطة
                الطلابية والتعليم.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* AMR's hackathon */}
              <div className="border border-ink/10 bg-cream p-6 transition-colors hover:border-orange/30">
                <div className="flex items-center gap-3">
                  <Trophy size={20} strokeWidth={1.7} className="text-orange" />
                  <span className="font-ui text-[12px] font-bold text-ink/45">
                    عمرو
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-ink">
                  {instructors[0].hackathon.title}
                </h3>

                <p className="mt-2 font-body text-[13px] leading-[1.8] text-ink-soft/70">
                  {instructors[0].hackathon.note}
                </p>
              </div>

              {/* MOHAMED's hackathon */}
              <div className="border border-ink/10 bg-cream p-6 transition-colors hover:border-orange/30">
                <div className="flex items-center gap-3">
                  <Award size={20} strokeWidth={1.7} className="text-orange" />
                  <span className="font-ui text-[12px] font-bold text-ink/45">
                    محمد
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-ink">
                  {instructors[1].hackathon.title}
                </h3>

                <p className="mt-2 font-body text-[13px] leading-[1.8] text-ink-soft/70">
                  {instructors[1].hackathon.note}
                </p>
              </div>

              {/* STUDENT ACTIVITIES */}
              <div className="border border-ink/10 bg-cream p-6 sm:col-span-2">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange">
                    <Users size={18} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      أنشطة طلابية
                    </h3>

                    <p className="mt-2 max-w-2xl font-body text-[13px] leading-[1.9] text-ink-soft/70">
                      شاركنا في أنشطة طلابية داخل الجامعة وكان لينا دور في
                      مساعدة وتعليم طلاب أصغر مننا في بداية رحلتهم مع
                      البرمجة والتكنولوجيا.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section dir="rtl" className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pb-24 sm:pt-24">
        <div className="border border-ink/10 bg-cream px-6 py-10 text-center sm:px-12 sm:py-12">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-orange/10 text-orange">
            <MessageCircle size={18} strokeWidth={1.7} />
          </div>

          <h2 className="mt-5 font-display text-xl font-bold text-ink sm:text-3xl">
            عندك سؤال عن Robo Academy؟
          </h2>

          <p className="mx-auto mt-3 max-w-lg font-body text-[14px] leading-[1.9] text-ink-soft/70">
            تواصل معانا وهنوضحلك تفاصيل المنهج والمراحل الدراسية وطريقة
            التسجيل.
          </p>

          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-3 bg-orange px-6 py-3 font-ui text-[13px] font-bold text-cream transition-all duration-300 hover:-translate-y-1"
          >
            تواصل معنا
            <ArrowLeft
              size={14}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}