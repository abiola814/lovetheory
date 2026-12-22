import { Cormorant_Garamond, Great_Vibes } from 'next/font/google';
import './globals.css';
import { Footer, Header } from './site-chrome';

export const metadata = {
  title: { default: 'LOVETHEORY | Thoughtful gifts and personalised experiences', template: '%s | LOVETHEORY' },
  description: 'Discover personalised letters, videos and thoughtful gifts for the moments that matter.',
  icons: { icon: '/assets/lovetheory-logo.jpeg' },
};

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const script = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-script', display: 'swap' });

export const viewport = { themeColor: '#fff8ef', viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={display.variable + ' ' + script.variable}>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="shell">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
