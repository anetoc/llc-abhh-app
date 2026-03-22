"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { GitBranch, Activity, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function QuickAccess() {
  const locale = useLocale();
  const t = useTranslations("quickAccess");

  const items: { label: string; href: string; icon: LucideIcon; color: string; bgColor: string }[] = [
    {
      label: t("flowchart"),
      href: `/${locale}/wizard`,
      icon: GitBranch,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      label: t("cllIpi"),
      href: `/${locale}/calculadoras/cll-ipi`,
      icon: Activity,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: t("venetoclax"),
      href: `/${locale}/doses`,
      icon: BookOpen,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
  ];

  return (
    <div className="flex gap-2.5 px-4 mt-4">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex-1 flex flex-col items-center gap-2 py-3.5 px-2 bg-white/80 dark:bg-[#151829]/80 backdrop-blur-sm rounded-2xl border border-gray-100 dark:border-gray-800/60 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-center active:scale-95 transition-all duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.bgColor}`}>
              <Icon size={18} className={item.color} strokeWidth={2} />
            </div>
            <span className="text-[9px] font-semibold text-gray-700 dark:text-gray-300 leading-tight">
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
