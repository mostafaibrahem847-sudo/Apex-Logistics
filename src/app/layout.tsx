import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Inter } from 'next/font/google';
import AppShell from '@/components/AppShell';
import PageTransition from '@/components/PageTransition';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '900'],
});

const bileha = localFont({
  src: '../../public/fonts/jozsikabold.ttf',
  variable: '--font-bileha',
  display: 'swap',
  weight: '700',
  style: 'normal',
});

const jozsikaLight = localFont({
  src: '../../public/fonts/jozsikalight.ttf',
  variable: '--font-jozsika-light',
  display: 'swap',
  weight: '300',
  style: 'normal',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://apex-logistics-two.vercel.app'),
  title: 'Apex Logistics — Moving The World Forward',
  description:
    'Precision-engineered supply chain solutions connecting every corner of the globe with speed, reliability, and intelligence. Global freight, warehousing, and last-mile delivery.',
  keywords: ['logistics', 'shipping', 'freight', 'supply chain', 'warehousing', 'delivery', 'global logistics'],
  openGraph: {
    title: 'Apex Logistics — Moving The World Forward',
    description: 'Precision-engineered supply chain solutions for the modern world.',
    type: 'website',
    url: 'https://apex-logistics-two.vercel.app/',
    siteName: 'Apex Logistics',
    images: [
      {
        url: '/images/hero-bg.webp',
        width: 1024,
        height: 1024,
        alt: 'Apex Logistics global network hero image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apex Logistics — Moving The World Forward',
    description: 'Precision-engineered supply chain solutions for the modern world.',
    images: ['/images/hero-bg.webp'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bileha.variable} ${jozsikaLight.variable}`}>
      <body>
        <PageTransition>
          <AppShell>{children}</AppShell>
        </PageTransition>
      </body>
    </html>
  );
}
