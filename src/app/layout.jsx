import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://cyberwattsolutions.com'),
  title: {
    default: 'Cyberwatt — Interactive Electricity & Circuit Simulator',
    template: '%s | Cyberwatt',
  },
  description: 'Master electricity concepts through physics-grounded interactive simulations, circuit analysis tools, energy cost calculators, and quizzes.',
  keywords: ['electricity simulator', 'circuit simulator', 'ohms law calculator', 'series parallel circuit', 'home electricity load', 'multimeter practice', 'physics education'],
  authors: [{ name: 'CodesRahul96', url: 'https://github.com/CodesRahul96' }],
  creator: 'CodesRahul96',
  publisher: 'CyberWatt Solutions',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/assets/logo-cyberwatt.png',
  },
  openGraph: {
    title: 'Cyberwatt — Interactive Electricity & Circuit Simulator',
    description: 'Learn voltage, current, resistance, power, and safety through interactive simulations.',
    url: 'https://cyberwattsolutions.com',
    siteName: 'Cyberwatt',
    images: [
      {
        url: '/assets/logo-cyberwatt.png',
        width: 512,
        height: 512,
        alt: 'Cyberwatt Electricity Learning Platform Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cyberwatt — Interactive Electricity & Circuit Simulator',
    description: 'Learn voltage, current, resistance, power, and safety through interactive simulations.',
    creator: '@CodesRahul96',
    images: ['/assets/logo-cyberwatt.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
