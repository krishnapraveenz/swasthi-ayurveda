import { Playfair_Display, Lora, Cormorant_Garamond } from 'next/font/google';
import "./globals.css";
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-accent',
  display: 'swap',
});

export const metadata = {
  title: 'Swasthi Ayurveda | Authentic Ayurvedic Healing Center in Kerala',
  description: 'Experience authentic Ayurvedic treatments at Swasthi Ayurveda in Adakkaputhur, Palakkad, Kerala. Expert Vaidyas offer Panchakarma, rejuvenation therapy, and holistic wellness programs.',
  keywords: 'Ayurveda, Panchakarma, Kerala Ayurveda, Ayurvedic treatment, wellness retreat, holistic healing, Palakkad, rejuvenation, stress management',
  authors: [{ name: 'Swasthi Ayurveda' }],
  openGraph: {
    title: 'Swasthi Ayurveda | Authentic Ayurvedic Healing Center',
    description: 'Discover your path to holistic wellness at Swasthi Ayurveda. Authentic treatments, expert Vaidyas, serene Kerala environment.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Swasthi Ayurveda',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable} ${cormorant.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
