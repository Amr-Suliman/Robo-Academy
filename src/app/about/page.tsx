import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Users,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "أساس قوي من البداية",
    desc: "بنبدأ مع كل طالب من مستواه، ونساعده يفهم أساسيات البرمجة والتفكير المنطقي بشكل بسيط وواضح.",
  },
  {
    icon: Rocket,
    title: "التعلم بالممارسة",
    desc: "بنخلي الطالب يطبق اللي بيتعلمه بنفسه، لأن الفهم الحقيقي بييجي من التجربة والمحاولة وبناء المشاريع.",
  },
  {
    icon: Users,
    title: "مناسب لكل مرحلة",
    desc: "بنقدم تجربة تعليمية تناسب الأطفال وطلاب الإعدادي وأولى وتانية ثانوي، مع مراعاة اختلاف كل مرحلة.",
  },
  {
    icon: Sparkles,
    title: "نبني طريقة تفكير",
    desc: "هدفنا مش حفظ الأكواد، لكن إن الطالب يتعلم يحلل المشكلة ويفكر في الحل ويحوّل أفكاره لحاجة حقيقية.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section
        dir="rtl"
        className="mx-auto max-w-4xl px-6 pt-14 text-right sm:pt-20"
      >
        <span className="mb-5 inline-flex items-center gap-2 border border-orange/30 bg-orange/10 px-4 py-2 font-ui text-[13px] font-bold text-orange-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" />
          عن Robo Academy
        </span>

        <h1 className="font-display text-4xl font-bold leading-[1.3] text-ink sm:text-5xl">
          بنعلّم البرمجة
          <br />
          <span className="text-orange">
            بطريقة تبني عقل يفكر.
          </span>
        </h1>

        <p className="mt-6 max-w-3xl font-body text-[17px] leading-loose text-ink-soft/85">
          Robo Academy هي مساحة تعليمية بنحاول من خلالها نقرّب البرمجة
          والتكنولوجيا للأطفال وطلاب الإعدادي وأولى وتانية ثانوي، ونقدمها
          بشكل يناسب كل مرحلة عمرية بعيدًا عن الحفظ والتلقين.
        </p>
      </section>

      {/* القصة */}
      <section className="mx-auto mt-20 max-w-6xl px-6">
        <div
          dir="rtl"
          className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]"
        >
          {/* النص */}
          <div className="order-1">
            <span className="font-ui text-[13px] font-bold text-orange">
              البداية
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.35] text-ink sm:text-4xl">
              الفكرة بدأت من تجربتنا
              <br />
              <span className="text-orange">
                كطلاب Computer Science.
              </span>
            </h2>

            <p className="mt-6 font-body text-[16px] leading-loose text-ink-soft/85">
              إحنا عمرو الجوهري ومحمد المليجي، طلاب في السنة الرابعة
              في مجال Computer Science. خلال رحلتنا في البرمجة، عرفنا
              قد إيه البداية الصح بتفرق في طريقة فهم الشخص للمجال
              بعد كده.
            </p>

            <p className="mt-4 font-body text-[16px] leading-loose text-ink-soft/85">
              ومن هنا بدأت فكرة Robo Academy. حبينا نعمل تجربة تساعد
              الطالب يبدأ بدري، ويفهم البرمجة بشكل عملي، ويكتشف المجال
              بنفسه بدل ما تكون أول علاقته بالبرمجة مجرد مادة دراسية
              أو مجموعة أكواد محتاج يحفظها.
            </p>

            <p className="mt-4 font-body text-[16px] leading-loose text-ink-soft/85">
              هدفنا إن الطالب يخرج من كل مرحلة وهو فاهم أكتر، قادر
              يفكر بشكل أفضل، وعنده فضول يكمل ويتعلم أكتر.
            </p>
          </div>

          {/* الجزء البصري */}
          <div className="relative order-2">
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

              <div className="absolute inset-0 flex items-center justify-center text-center">
                <div>
                  <div className="font-display text-4xl font-black text-cream">
                    Amr & Mohamed
                  </div>

                  <div className="mt-2 font-ui text-xs tracking-[0.2em] text-orange">
                    COMPUTER SCIENCE
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 bg-orange px-5 py-4 text-cream shadow-[0_20px_50px_-20px_rgba(23,20,15,0.35)]">
              <div className="font-display text-lg font-bold">
                عمرو & محمد
              </div>

              <div className="mt-1 font-ui text-[10px] opacity-90">
                Computer Science Students
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* الرؤية */}
      <section
        dir="rtl"
        className="mx-auto mt-28 max-w-6xl px-6"
      >
        <div className="border-y border-ink/10 py-16">
          <div className="max-w-3xl">
            <span className="font-ui text-[13px] font-bold text-orange">
              رؤيتنا
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.35] text-ink sm:text-4xl">
              مش هدفنا إن الطالب
              <br />
              <span className="text-orange">
                يعرف يكتب كود وبس.
              </span>
            </h2>

            <p className="mt-6 font-body text-[16px] leading-loose text-ink-soft/85">
              إحنا عايزين نخلي البرمجة وسيلة تساعد الطالب يكتسب طريقة
              مختلفة في التفكير؛ يعرف يقسم المشكلة، يدور على الحل،
              يجرب، يغلط، ويبدأ من جديد.
            </p>

            <p className="mt-4 font-body text-[16px] leading-loose text-ink-soft/85">
              ومع الوقت، يتحول اللي بيتعلمه من مجرد معلومات إلى مهارات
              يقدر يستخدمها في مشروعات حقيقية، سواء كمل في البرمجة،
              الروبوتكس، الذكاء الاصطناعي، أو أي مجال تكنولوجي يكتشف
              إنه مناسب له.
            </p>
          </div>
        </div>
      </section>

      {/* القيم */}
      <section
        dir="rtl"
        className="mx-auto mt-28 max-w-6xl px-6"
      >
        <div className="text-right">
          <span className="font-ui text-[13px] font-bold text-orange">
            أسلوبنا
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            إيه اللي بنحاول نعمله بشكل مختلف؟
          </h2>

          <p className="mt-4 max-w-2xl font-body text-[15px] leading-loose text-ink-soft/80">
            بنركز على تجربة الطالب نفسها؛ إزاي يبدأ، إزاي يفهم،
            وإزاي يفضل عنده فضول يكمل.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 border border-ink/10 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange/30"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-orange/10 text-orange-deep">
                <Icon size={20} />
              </div>

              <div>
                <h4 className="font-display text-lg font-bold text-ink">
                  {title}
                </h4>

                <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft/80">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section
        dir="rtl"
        className="mx-auto mt-28 max-w-4xl px-6 pb-24 text-center"
      >
        <h2 className="font-display text-3xl font-bold leading-[1.4] text-ink sm:text-4xl">
          البداية ممكن تكون
          <span className="text-orange"> أول خطوة.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl font-body text-[16px] leading-loose text-ink-soft/80">
          سواء كان الطالب لسه بيكتشف البرمجة أو بدأ بالفعل، إحنا
          مؤمنين إن كل رحلة كبيرة بتبدأ بخطوة بسيطة، والمهم تكون
          الخطوة دي في الاتجاه الصح.
        </p>
      </section>

      <Footer />
    </main>
  );
}