import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name — Independent Digital Builder',
  description: 'I turn real-world problems into simple, working digital solutions. Websites, useful tools and thoughtful digital experiences.',
  openGraph: { title: 'Your Name — Independent Digital Builder', description: 'Building useful things for real-world problems.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
