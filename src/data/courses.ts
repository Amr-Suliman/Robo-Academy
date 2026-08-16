import type { Course } from "@/types";

export const courses: Course[] = [
  {
    slug: "first-secondary",
    title: "الصف الأول الثانوي",
    description:
      "برنامج تأسيسي في البرمجة يساعد الطالب على فهم الأساسيات، وتنمية التفكير المنطقي، وبناء قاعدة قوية يبدأ منها في عالم البرمجة.",
    icon: "code",
    level: "أولى ثانوي",
    status: "available",
  },
  {
    slug: "second-secondary",
    title: "الصف الثاني الثانوي",
    description:
      "منهج يطوّر مهارات الطالب في البرمجة وحل المشكلات من خلال شرح منظم وتطبيق عملي يناسب مستواه الدراسي.",
    icon: "cpu",
    level: "تانية ثانوي",
    status: "available",
  },
  {
    slug: "preparatory",
    title: "المرحلة الإعدادية",
    description:
      "برنامج تأسيسي مبسط يعرّف الطالب بعالم البرمجة وينمي لديه التفكير المنطقي وحل المشكلات بطريقة مناسبة لمرحلته.",
    icon: "brain",
    level: "الإعدادية",
    status: "coming-soon",
  },
  {
    slug: "primary",
    title: "المرحلة الابتدائية",
    description:
      "محتوى تعليمي مبسط للأطفال يساعدهم على اكتشاف البرمجة وتنمية التفكير والإبداع من خلال تجربة تعليمية مناسبة لأعمارهم.",
    icon: "sparkles",
    level: "الابتدائية",
    status: "coming-soon",
  },
];