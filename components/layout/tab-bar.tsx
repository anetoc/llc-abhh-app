"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Home, Calculator, FileText, Info } from "lucide-react";

export function TabBar() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const tabs = [
    { key: "home", href: `/${locale}`, icon: Home },
    { key: "calculators", href: `/${locale}/calculadoras`, icon: Calculator },
    { key: "papers", href: `/${locale}/papers`, icon: FileText },
    { key: "about", href: `/${locale}/sobre`, icon: Info },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
      <div className="w-full max-w-[430px] bg-white/80 dark:bg-abhh-dark/80 backdrop-blur-xl border-t border-gray-200/60 dark:border-gray-800/60 flex justify-around py-2 pb-[max(env(safe-area-inset-bottom),8px)]">
        {tabs.map((tab) => {
          const isActive = tab.key === "home"
            ? pathname === `/${locale}`
            : pathname.startsWith(tab.href);
          const Icon = tab.icon;

          return (
            <Link
              key={tab.key}
              href={tab.href}
              className={`flex flex-col items-center gap-1 text-center relative px-4 py-1 rounded-lg transition-all duration-200 ${
                isActive
                  ? "text-abhh-burgundy"
                  : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              }`}
            >
              {isActive && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-abhh-burgundy" />
              )}
              <Icon
                size={18}
                strokeWidth={isActive ? 2.5 : 1.8}
                className="transition-all duration-200"
              />
              <span className={`text-[8px] leading-none ${isActive ? "font-bold" : "font-medium"}`}>
                {t(tab.key)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
