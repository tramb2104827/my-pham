import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { AppProviders } from './providers';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

const displayFont = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-display',
});
const bodyFont = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Rosé Glow Beauty',
  description:
    'Cửa hàng mỹ phẩm pastel với flash sale, bản đồ giao hàng và thanh toán MoMo/ZaloPay.',
  applicationName: 'Rosé Glow Beauty',
  keywords: ['my pham', 'cosmetics', 'flash sale', 'serum', 'skincare'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="bg-[var(--background)]">
      <body className={`${displayFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
        <AppProviders>
          <Header />
          <main className="min-h-screen bg-gradient-to-b from-blush-50 to-white text-cocoa">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
