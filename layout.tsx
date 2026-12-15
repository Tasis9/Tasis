import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tasis - See what grows tomorrow.',
  description: 'Tasis brengt vroeg groeiende marktsignalen, commerciele kansen en betrouwbare trenddata samen.',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
