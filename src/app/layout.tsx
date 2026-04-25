import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "LightCare | منصة ذكية لإدارة الإنارة العمومية",
  description: "منصة رقمية ذكية لإدارة شكايات وصيانة الإنارة العمومية في صفاقس",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable} antialiased scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
