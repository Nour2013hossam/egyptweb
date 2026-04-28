import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مصر أم الدنيا",
  description:
    "تجربة عربية سينمائية تفاعلية تحتفي بعظمة مصر وتاريخها وحاضرها ومستقبلها.",
  keywords: ["مصر", "الأهرامات", "النيل", "حضارة", "3D"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
