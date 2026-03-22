"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";

type CriteriaRow = {
  criteria: string;
  iwcll: string;
  bgcll: string;
  rationale?: string;
  isDifferent: boolean;
};

export function CriteriaComparison() {
  const t = useTranslations("calculator.criteria");
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  // Build rows from translations
  const rowCount = 7; // fixed number of criteria rows
  const rows: CriteriaRow[] = [];
  for (let i = 0; i < rowCount; i++) {
    rows.push({
      criteria: t(`rows.${i}.criteria`),
      iwcll: t(`rows.${i}.iwcll`),
      bgcll: t(`rows.${i}.bgcll`),
      rationale: t(`rows.${i}.rationale`),
      isDifferent: i < 6, // first 6 are different, last one is not
    });
  }

  function toggleRow(idx: number) {
    setExpandedRow((prev) => (prev === idx ? null : idx));
  }

  return (
    <div className="my-4">
      {/* Column headers */}
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-px mb-1 px-1">
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
          {t("header")}
        </p>
        <p className="text-[9px] font-bold text-chapter-prognosis-text dark:text-[#5588cc] uppercase tracking-[2px]">
          {t("iwcll")}
        </p>
        <p className="text-[9px] font-bold text-chapter-bgcll-text dark:text-[#9966ee] uppercase tracking-[2px]">
          {t("bgcll")}
        </p>
      </div>

      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {rows.map((row, idx) => {
            const isExpanded = expandedRow === idx;
            const hasRationale = Boolean(row.rationale);

            return (
              <div key={idx}>
                <button
                  onClick={() => hasRationale && toggleRow(idx)}
                  disabled={!hasRationale}
                  aria-expanded={isExpanded}
                  className={`
                    w-full text-left grid grid-cols-[1fr_1fr_1fr] gap-2 px-3 py-3
                    transition-colors
                    ${hasRationale ? "active:bg-gray-50 dark:active:bg-white/5 cursor-pointer" : "cursor-default"}
                    ${row.isDifferent ? "bg-[#811519]/5 dark:bg-[#811519]/10" : ""}
                  `}
                >
                  {/* Criteria name */}
                  <div className="flex items-start gap-1.5">
                    {row.isDifferent && (
                      <span className="w-1 h-1 rounded-full bg-abhh-burgundy dark:bg-red-400 flex-shrink-0 mt-1.5" />
                    )}
                    <span
                      className={`text-[10px] font-semibold leading-snug ${
                        row.isDifferent
                          ? "text-gray-800 dark:text-gray-200"
                          : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {row.criteria}
                    </span>
                    {hasRationale && (
                      <ChevronDown
                        size={10}
                        className={`text-gray-300 dark:text-gray-600 ml-auto flex-shrink-0 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                      />
                    )}
                  </div>

                  {/* iwCLL column */}
                  <p
                    className={`text-[10px] leading-snug ${
                      row.isDifferent
                        ? "text-chapter-prognosis-text dark:text-[#5588cc]"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {row.iwcll}
                  </p>

                  {/* BGCLL column */}
                  <p
                    className={`text-[10px] leading-snug ${
                      row.isDifferent
                        ? "text-chapter-bgcll-text dark:text-[#9966ee]"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  >
                    {row.bgcll}
                  </p>
                </button>

                {/* Expanded rationale */}
                {isExpanded && row.rationale && (
                  <div className="px-3 pb-3 pt-1 bg-gray-50 dark:bg-gray-800/40 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-1">
                      {t("rationale")}
                    </p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-relaxed">
                      {row.rationale}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex items-center gap-3 px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-abhh-burgundy dark:bg-red-400" />
          <span className="text-[9px] text-gray-500 dark:text-gray-400">
            {t("legend")}
          </span>
        </div>
        <span className="text-[9px] text-gray-400">{`· ${t("legendTap")}`}</span>
      </div>
    </div>
  );
}
