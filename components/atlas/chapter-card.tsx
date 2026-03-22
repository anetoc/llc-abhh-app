"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import type { ChapterMeta } from "@/lib/chapters";

const colorMap: Record<string, { bg: string; text: string }> = {
  diagnosis: { bg: "bg-chapter-diagnosis-light dark:bg-[rgba(196,30,36,0.2)]", text: "text-chapter-diagnosis-text dark:text-[#e85555]" },
  prognosis: { bg: "bg-chapter-prognosis-light dark:bg-[rgba(25,86,168,0.2)]", text: "text-chapter-prognosis-text dark:text-[#5588cc]" },
  treatment: { bg: "bg-chapter-treatment-light dark:bg-[rgba(25,168,85,0.2)]", text: "text-chapter-treatment-text dark:text-[#55cc88]" },
  doses: { bg: "bg-chapter-doses-light dark:bg-[rgba(230,126,34,0.2)]", text: "text-chapter-doses-text dark:text-[#e6a855]" },
  bgcll: { bg: "bg-chapter-bgcll-light dark:bg-[rgba(124,58,237,0.2)]", text: "text-chapter-bgcll-text dark:text-[#9966ee]" },
};

export function ChapterCard({ chapter, index = 0 }: { chapter: ChapterMeta; index?: number }) {
  const locale = useLocale();
  const t = useTranslations("chapters");
  const colors = colorMap[chapter.colorKey];

  return (
    <Link
      href={`/${locale}/${chapter.route}`}
      style={{ animationDelay: `${index * 80}ms` }}
      className="animate-fade-up flex items-center gap-3 p-3.5 bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] active:scale-[0.98] transition-transform"
    >
      <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center font-extrabold text-sm ${colors.bg} ${colors.text}`}>
        {chapter.number}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-xs font-bold text-gray-900 dark:text-gray-100">
          {t(`${chapter.colorKey}.title`)}
        </h3>
        <p className="text-[9px] text-gray-400 mt-0.5">
          {t(`${chapter.colorKey}.description`)}
        </p>
      </div>
      <ChevronRight size={16} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
    </Link>
  );
}
