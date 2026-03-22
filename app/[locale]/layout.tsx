import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/config";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { TabBar } from "@/components/layout/tab-bar";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Logo } from "@/components/brand/logo";
import "../globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Consenso LLC — ABHH",
  description: "Consenso Brasileiro de Leucemia Linfocítica Crônica",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LLC",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = (await import(`../../messages/${locale}.json`)).default;

  return (
    <html lang={locale} className={montserrat.variable} suppressHydrationWarning>
      <body className="font-sans bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            {/* Mobile container with phone-like frame */}
            <div className="max-w-[430px] mx-auto min-h-screen relative bg-abhh-cream dark:bg-abhh-dark phone-frame">
              {/* Sticky header with locale switcher and theme toggle */}
              <header className="sticky top-0 z-40 flex items-center justify-between px-4 py-2 bg-abhh-cream/80 dark:bg-abhh-dark/80 backdrop-blur-xl border-b border-gray-200/40 dark:border-gray-800/40">
                <div className="flex items-center gap-2">
                  <Logo size={28} />
                  <span className="text-xs font-bold text-abhh-burgundy dark:text-abhh-accent tracking-widest">
                    LLC
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <LocaleSwitcher />
                  <ThemeToggle />
                </div>
              </header>

              {/* Main content with padding-bottom to clear the fixed TabBar */}
              <div className="pb-[calc(56px+env(safe-area-inset-bottom))]">
                {children}
              </div>
            </div>

            {/* Fixed bottom tab bar */}
            <TabBar />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
