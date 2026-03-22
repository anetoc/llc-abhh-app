"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  calculateCLLIPI,
  getRiskGroup,
  type CLLIPIFactors,
  type RiskGroup,
} from "@/lib/cll-ipi";

type FactorKey = keyof CLLIPIFactors;

const FACTORS: { key: FactorKey; tKey: string; points: number }[] = [
  { key: "ageOver65", tKey: "age", points: 1 },
  { key: "binetBCOrRaiIIV", tKey: "stage", points: 1 },
  { key: "b2mOver3_5", tKey: "b2m", points: 2 },
  { key: "ighvUnmutated", tKey: "ighv", points: 2 },
  { key: "del17pOrTP53", tKey: "tp53", points: 4 },
];

const RISK_TABLE: { group: RiskGroup; range: string; survival: string; ci: string }[] = [
  { group: "low", range: "0–1", survival: "93.2%", ci: "90.5–96.0" },
  { group: "intermediate", range: "2–3", survival: "79.3%", ci: "75.5–83.2" },
  { group: "high", range: "4–6", survival: "63.3%", ci: "57.9–68.8" },
  { group: "veryHigh", range: "7–10", survival: "23.3%", ci: "12.5–34.1" },
];

const riskGradient: Record<RiskGroup, string> = {
  low: "from-green-500 to-green-600",
  intermediate: "from-yellow-400 to-yellow-500",
  high: "from-orange-500 to-orange-600",
  veryHigh: "from-red-600 to-red-700",
};

const riskRowHighlight: Record<RiskGroup, string> = {
  low: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
  intermediate: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
  high: "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800",
  veryHigh: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
};

export function CLLIPICalculator() {
  const t = useTranslations("calculator.cllIpi");
  const tc = useTranslations("common");

  const [factors, setFactors] = useState<CLLIPIFactors>({
    ageOver65: false,
    binetBCOrRaiIIV: false,
    b2mOver3_5: false,
    ighvUnmutated: false,
    del17pOrTP53: false,
  });

  function setFactor(key: FactorKey, value: boolean) {
    setFactors((prev) => ({ ...prev, [key]: value }));
  }

  const score = calculateCLLIPI(factors);
  const result = getRiskGroup(score);

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      {/* Factors card */}
      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
            {t("factors")}
          </p>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {FACTORS.map((f) => (
            <div key={f.key} className="flex items-center justify-between px-4 py-3 gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 dark:text-gray-100 leading-tight">
                  {t(f.tKey)}
                </p>
                <p className="text-[9px] text-gray-400 mt-0.5">
                  +{f.points} {f.points === 1 ? "pt" : "pts"}
                </p>
              </div>
              <div className="flex rounded-lg overflow-hidden text-[9px] font-semibold">
                <button
                  onClick={() => setFactor(f.key, true)}
                  className={`px-3 py-1.5 transition-colors ${
                    factors[f.key]
                      ? "bg-abhh-burgundy text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                  }`}
                >
                  {tc("yes")}
                </button>
                <button
                  onClick={() => setFactor(f.key, false)}
                  className={`px-3 py-1.5 transition-colors ${
                    !factors[f.key]
                      ? "bg-abhh-burgundy text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                  }`}
                >
                  {tc("no")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Score result card */}
      <div
        className={`bg-gradient-to-br ${riskGradient[result.group]} rounded-2xl p-5 text-white shadow-md`}
      >
        <p className="text-[9px] font-bold uppercase tracking-[2px] opacity-80 mb-1">
          {t("score")}
        </p>
        <div className="flex items-end gap-3">
          <span className="text-5xl font-extrabold leading-none">{score}</span>
          <span className="text-base font-semibold opacity-90 mb-1">/ 10</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="bg-white/20 rounded-full px-3 py-1 text-xs font-bold">
            {t(`risk.${result.group}`)}
          </span>
        </div>
        <p className="mt-2 text-[10px] opacity-80">
          {t("survival")}: {result.survival5yr}{" "}
          <span className="opacity-70">(95% CI: {result.survivalCI}%)</span>
        </p>
      </div>

      {/* Classification table */}
      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
            {t("classification")}
          </p>
        </div>
        <div className="px-3 pb-3 flex flex-col gap-1.5">
          {RISK_TABLE.map((row) => {
            const isActive = row.group === result.group;
            return (
              <div
                key={row.group}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 border transition-colors ${
                  isActive
                    ? `${riskRowHighlight[row.group]} border-l-2`
                    : "bg-gray-50 dark:bg-gray-800/40 border-transparent"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-current flex-shrink-0 opacity-70" />
                  )}
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {t(`risk.${row.group}`)}
                  </span>
                  <span className="text-[9px] text-gray-400 font-mono">{row.range}</span>
                </div>
                <div className="text-right">
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {row.survival}
                  </span>
                  <span className="text-[8px] text-gray-400 ml-1">
                    ({row.ci})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
