import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://jyoshna.dev'),
  title: 'Jyoshna Maraboyina — Software Engineer & Founder',
  description:
    'Portfolio of Jyoshna Maraboyina — CSE student, Founder of Akshna Solutions, and multi-disciplinary builder across AI, Full-Stack, Data, and Automation.',
  keywords: ['Jyoshna Maraboyina', 'Software Engineer', 'AI', 'Full Stack', 'Portfolio', 'Akshna Solutions'],
  openGraph: {
    title: 'Jyoshna Maraboyina — Software Engineer & Founder',
    description: 'A jack of all trades — and proud of it.',
    images: [{ url: '/images/jyoshna.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jyoshna Maraboyina',
    images: [{ url: '/images/jyoshna.png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-surface-0 text-[var(--text-primary)] antialiased">{children}</body>
    </html>
  );
}
