"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export function QuickAccess() {
  const locale = useLocale();
  const t = useTranslations("quickAccess");

  const items = [
    { label: t("flowchart"), href: `/${locale}/tratamento`, icon: "🔀" },
    { label: t("cllIpi"), href: `/${locale}/calculadoras/cll-ipi`, icon: "📊" },
    { label: t("venetoclax"), href: `/${locale}/doses`, icon: "💊" },
  ];

  return (
    <div className="flex gap-2 px-4 mt-4">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex-1 flex flex-col items-center gap-1 py-3 px-2 bg-white dark:bg-[#151829] rounded-xl shadow-sm text-center active:scale-95 transition-transform"
        >
          <span className="text-lg">{item.icon}</span>
          <span className="text-[9px] font-semibold text-gray-700 dark:text-gray-300 leading-tight">
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}
