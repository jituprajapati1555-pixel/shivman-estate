import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Manrope } from 'next/font/google';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import CustomCursor from '@/components/ui/custom-cursor';
import SmoothScroll from '@/components/ui/smooth-scroll';
import FloatingWhatsApp from '@/components/ui/floating-whatsapp';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shivamestate.com'),
  title: {
    default: 'Shivam Estate | Luxury Real Estate',
    template: '%s | Shivam Estate',
  },
  description:
    'Shivam Estate crafts ultra-luxury residences where luxury meets legacy. Explore our landmark tower, private site visits and 15+ years of trusted expertise.',
  keywords: [
    'luxury real estate',
    'Shivam Estate',
    'premium apartments',
    'villas',
    'penthouse',
  ],
  openGraph: {
    title: 'Shivam Estate | Luxury Real Estate',
    description:
      'Where Luxury Meets Legacy. Ultra-luxury residences crafted by Shivam Estate.',
    type: 'website',
    siteName: 'Shivam Estate',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shivam Estate | Luxury Real Estate',
    description: 'Where Luxury Meets Legacy.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${manrope.variable} font-body bg-background text-foreground antialiased`}
      >
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
