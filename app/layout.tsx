import type { Metadata } from "next";
import { Cairo, Noto_Kufi_Arabic } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "مصر أم الدنيا",
  description: "تجربة سينمائية عربية تفاعلية ثلاثية الأبعاد تحتفي بمجد مصر وحاضرها ومستقبلها.",
  keywords: ["مصر", "الأهرامات", "النيل", "حضارة", "Arabic 3D Experience"],
  openGraph: {
    title: "مصر أم الدنيا",
    description: "رحلة بصرية تفاعلية داخل روح مصر.",
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className={`${cairo.variable} ${kufi.variable} bg-navy text-white antialiased`}>{children}</body>
    </html>
  );
}
