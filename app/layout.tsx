import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'مصر أم الدنيا',
  description:
    'تجربة رقمية سينمائية تفاعلية تحتفي بعظمة مصر التاريخية والثقافية والحديثة.',
  keywords: ['مصر', 'الأهرامات', 'النيل', 'الحضارة المصرية', 'مصر أم الدنيا'],
  openGraph: {
    title: 'مصر أم الدنيا',
    description:
      'موقع عربي تفاعلي ثلاثي الأبعاد يجسد تاريخ مصر ومجدها ومستقبلها بأسلوب سينمائي فاخر.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
