import type { Metadata } from 'next';
import './globals.css';

const siteDescription =
  'Sukhman Aulakh is an independent digital builder creating practical websites, custom tools and thoughtful digital solutions for real-world problems.';

export const metadata: Metadata = {
  title: 'Sukhman Aulakh — Independent Digital Builder',
  description: siteDescription,
  openGraph: {
    title: 'Sukhman Aulakh — Independent Digital Builder',
    description: 'Building useful digital solutions for real-world problems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
