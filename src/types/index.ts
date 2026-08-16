export interface NavLink {
  label: string;
  href: string;
}

export type Course = {
  slug: string;
  title: string;
  description: string;
  icon: "code" | "cpu" | "brain" | "sparkles";
  level: "أولى ثانوي" | "تانية ثانوي" | "الإعدادية" | "الابتدائية";
  status: "available" | "coming-soon";
};

export type Instructor = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  facebook: string;
  whatsapp: string;
};