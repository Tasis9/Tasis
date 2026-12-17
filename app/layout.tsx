import './globals.css';
import type { Metadata } from 'next';
import SiteHeader from './components/SiteHeader';

export const metadata: Metadata = {
  title: 'Tasis - See what grows tomorrow.',
  description: 'Tasis brengt vroeg groeiende marktsignalen, commerciele kansen en het verdienmodel erachter samen.',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
