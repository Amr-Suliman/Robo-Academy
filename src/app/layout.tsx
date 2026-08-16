import type { Metadata } from "next";
import {
  El_Messiri,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";

const elMessiri = El_Messiri({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  variable: "--font-el-messiri",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Robo Academy | روبو أكاديمي",
  description:
    "Robo Academy أكاديمية متخصصة في تعليم البرمجة والروبوتكس لطلاب المرحلة الإعدادية والثانوية والأطفال، من التأسيس إلى بناء المهارات والمشروعات.",
  keywords: [
    "Robo Academy",
    "روبو أكاديمي",
    "تعليم البرمجة",
    "برمجة للأطفال",
    "برمجة للطلاب",
    "برمجة أولى ثانوي",
    "برمجة تانية ثانوي",
    "روبوتكس",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${elMessiri.variable} ${ibmPlexArabic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}