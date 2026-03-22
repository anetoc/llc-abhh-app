"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

export function TabBar() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  const tabs = [
    { key: "home", href: `/${locale}`, icon: "🏠" },
    { key: "calculators", href: `/${locale}/calculadoras`, icon: "🧮" },
    { key: "papers", href: `/${locale}/papers`, icon: "📄" },
    { key: "about", href: `/${locale}/sobre`, icon: "ℹ️" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-abhh-dark border-t border-gray-200 dark:border-gray-800 flex justify-around py-2 pb-[max(env(safe-area-inset-bottom),8px)] z-50">
      {tabs.map((tab) => {
        const isActive = tab.key === "home"
          ? pathname === `/${locale}`
          : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.key}
            href={tab.href}
            className={`flex flex-col items-center gap-0.5 text-center ${
              isActive ? "text-abhh-burgundy" : "text-gray-400"
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            <span className={`text-[8px] ${isActive ? "font-bold" : "font-medium"}`}>
              {t(tab.key)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
