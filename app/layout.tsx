import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from './components/LanguageProvider';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

export const metadata: Metadata = {
  title: 'Tasis Europe - From trend to business model.',
  description:
    'Tasis Europe brengt vroeg groeiende marktsignalen uit Europa, commerciele kansen en het verdienmodel erachter samen.',
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <LanguageProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
