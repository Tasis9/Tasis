import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tasis — See what grows tomorrow.',
  description:
    'Tasis brengt vroeg groeiende marktsignalen, commerciële kansen en betrouwbare trenddata samen.',
};

const themeScript = `
try {
  var t = localStorage.getItem('tasis-theme') || 'system';
  var dark = t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (dark) document.documentElement.classList.add('dark');
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
