
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { cn } from '@/lib/utils';
import { isLocale } from '@/i18n.config';

export const metadata: Metadata = {
  title: 'Python Prep',
  description: 'A comprehensive and integrated site to learn Python, designed by Engineer Yehia Mohammed.',
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: routeLang } = await params;
  if (!isLocale(routeLang)) notFound();
  const lang = routeLang;
  // The <html> and <body> tags are now in the root layout (src/app/layout.tsx)
  // to prevent hydration errors. We can still apply language-specific classes to a wrapper div.
  return (
    <div className={cn(lang === 'ar' && 'font-arabic')}>
      {children}
    </div>
  );
}
