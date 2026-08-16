"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (
        form.elements.namedItem("message") as HTMLTextAreaElement
      ).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("فشل الإرسال");
      }

      setSubmitted(true);
    } catch {
      setError("حصل خطأ، حاول تاني.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />

      {/* Header */}
      <section className="mx-auto max-w-4xl px-6 pt-12 text-center sm:pt-16">
        <span className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[13px] font-bold text-orange-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          تواصل معنا
        </span>

        <h1 className="font-display text-4xl font-bold leading-[1.3] text-ink sm:text-5xl">
          جاهز تبدأ؟
          <br />
          <span className="text-orange">تواصل معانا.</span>
        </h1>

        <p className="mx-auto mt-5 font-body text-[16px] text-ink-soft/80">
          ابعتلنا بياناتك وهنكلمك بكل التفاصيل.
        </p>
      </section>

      {/* Contact Form */}
      <section className="mx-auto mt-12 max-w-xl px-6 pb-24">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 border border-ink/10 bg-cream p-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange/12 text-orange-deep">
              <CheckCircle2 size={28} />
            </div>

            <h3 className="font-display text-xl font-bold text-ink">
              وصلت رسالتك!
            </h3>

            <p className="font-body text-[15px] text-ink-soft/80">
              هنتواصل معاك قريب.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 border border-ink/10 bg-cream p-7 sm:p-8"
          >
            {/* Name */}
            <div>
              <label className="mb-2 block font-ui text-[14px] font-semibold text-ink">
                الاسم
              </label>

              <input
                required
                name="name"
                type="text"
                placeholder="اسمك بالكامل"
                className="w-full border border-ink/15 bg-sand px-4 py-3.5 font-body text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-orange"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block font-ui text-[14px] font-semibold text-ink">
                البريد الإلكتروني
              </label>

              <input
                required
                name="email"
                type="email"
                placeholder="example@email.com"
                dir="ltr"
                className="w-full border border-ink/15 bg-sand px-4 py-3.5 font-body text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-orange"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block font-ui text-[14px] font-semibold text-ink">
                الرسالة
              </label>

              <textarea
                required
                name="message"
                rows={4}
                placeholder="اكتب استفسارك..."
                className="w-full resize-none border border-ink/15 bg-sand px-4 py-3.5 font-body text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-orange"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="font-ui text-[13px] font-semibold text-red-600">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group mt-1 flex items-center justify-center gap-3 bg-orange px-6 py-4 font-ui text-[15px] font-bold text-cream shadow-[0_14px_28px_-10px_rgba(194,97,31,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_32px_-10px_rgba(194,97,31,0.65)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <>
                  ابعت الرسالة

                  <span className="flex h-6 w-6 items-center justify-center bg-ink/20 transition-transform duration-300 group-hover:-translate-x-1">
                    <ArrowLeft size={13} />
                  </span>
                </>
              )}
            </button>
          </form>
        )}
      </section>

      <Footer />
    </main>
  );
}