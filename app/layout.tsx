import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Triatlon Kulüp Yönetim Sistemi',
    template: '%s | Triatlon Kulüp',
  },
  description:
    'Türkiye\'deki triatlon ve dayanıklılık spor kulüpleri için aidat yönetimi, antrenman planlaması ve veli iletişim platformu.',
  keywords: ['triatlon', 'kulüp yönetimi', 'sporcu takibi', 'aidat yönetimi', 'antrenman planlama'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
