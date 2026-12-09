import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ADITYA — Data Science · Machine Learning · Software',
  description: 'Portfolio of Aditya Yash Raj — building practical data-driven applications and intelligent systems.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: 'ADITYA — Building intelligent things', description: 'Data Science · Machine Learning · Software Development', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
