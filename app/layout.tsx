import type {Metadata} from 'next';
import { Prata, Montserrat } from 'next/font/google';
import './globals.css';

const prata = Prata({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Mary Fealkoff | Austin Luxury Real Estate',
  description: 'Top 1% nationwide. 38+ years of Austin luxury real estate expertise. Berkshire Hathaway HomeServices Texas Realty.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${prata.variable} ${montserrat.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
