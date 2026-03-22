"use client";

import type { ReactNode } from "react";

export type RecommendationCardProps = {
  level: "mandatory" | "recommended";
  title: string;
  children: ReactNode;
};

const levelConfig = {
  mandatory: {
    badge: "bg-abhh-burgundy text-white",
    border: "border-l-abhh-burgundy",
    label: "Obrigatório",
    dot: "bg-abhh-burgundy",
  },
  recommended: {
    badge: "bg-[#811519]/15 dark:bg-[#811519]/30 text-abhh-burgundy dark:text-red-300",
    border: "border-l-[#811519]/40",
    label: "Recomendado",
    dot: "bg-[#811519]/50",
  },
};

export function RecommendationCard({
  level,
  title,
  children,
}: RecommendationCardProps) {
  const config = levelConfig[level];

  return (
    <div
      className={`
        my-3 bg-white dark:bg-[#151829]
        dark:border dark:border-[#1e2240]
        rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)]
        border-l-4 ${config.border}
        overflow-hidden
      `}
    >
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center gap-2 flex-wrap">
        <span
          className={`text-[9px] font-bold uppercase tracking-wider rounded-full px-2.5 py-0.5 ${config.badge}`}
        >
          {config.label}
        </span>
        <h4 className="text-[11px] font-bold text-gray-900 dark:text-gray-100 leading-snug">
          {title}
        </h4>
      </div>

      {/* Content */}
      <div className="px-4 pb-4 text-[10px] text-gray-700 dark:text-gray-300 leading-relaxed [&>p]:mb-1.5 [&>ul]:list-disc [&>ul]:pl-4 [&>ul]:space-y-1">
        {children}
      </div>
    </div>
  );
}
