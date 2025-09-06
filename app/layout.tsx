import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Five Elements Hotels | India\'s Premier Conscious Hospitality Chain',
  description: 'Experience premium hospitality across Delhi, Haldwani, and Haridwar. India\'s socially and environmentally conscious hotel chain offering exceptional service and sustainable luxury.',
  keywords: 'hotels India, Delhi hotels, Haldwani hotels, Haridwar hotels, eco-friendly hotels, sustainable hospitality',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-neutral-50 text-neutral-900 antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}