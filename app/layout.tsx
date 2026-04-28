import type { Metadata } from 'next';
import { Noto_Kufi_Arabic } from 'next/font/google';
import './globals.css';

const notoKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'مصر أم الدنيا',
  description:
    'تجربة عربية سينمائية تفاعلية تحتفي بعظمة مصر عبر التاريخ والحاضر والمستقبل.',
  keywords: ['مصر', 'الأهرامات', 'النيل', 'الحضارة', 'مصر أم الدنيا'],
  openGraph: {
    title: 'مصر أم الدنيا',
    description:
      'منصة رقمية غامرة تعرض روح مصر الخالدة بهوية بصرية فائقة الفخامة.',
    locale: 'ar_EG',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${notoKufi.className} bg-navy text-ivory antialiased`}>{children}</body>
    </html>
  );
}
