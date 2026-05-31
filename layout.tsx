import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mano Rose — Video Editor & Content Creator',
  description: 'Cinematic portfolio of Mano Rose — Video Editor, Content Creator & Social Media Strategist based in Salem, Tamil Nadu.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
