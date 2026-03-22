"use client";

import { useTranslations } from "next-intl";
import { AlertTriangle } from "lucide-react";

type TlsRiskKey = "high" | "moderate" | "low";

const RAMP_UP_STEPS: { weekNum: string; dose: number; maxDose: number; tlsRisk: TlsRiskKey }[] = [
  { weekNum: "1", dose: 20, maxDose: 400, tlsRisk: "high" },
  { weekNum: "2", dose: 50, maxDose: 400, tlsRisk: "high" },
  { weekNum: "3", dose: 100, maxDose: 400, tlsRisk: "moderate" },
  { weekNum: "4", dose: 200, maxDose: 400, tlsRisk: "moderate" },
  { weekNum: "5+", dose: 400, maxDose: 400, tlsRisk: "low" },
];

const tlsColors: Record<TlsRiskKey, string> = {
  high: "text-red-600 dark:text-red-400",
  moderate: "text-amber-600 dark:text-amber-400",
  low: "text-green-600 dark:text-green-400",
};

const TLS_LABEL_KEYS: Record<TlsRiskKey, string> = {
  high: "tlsHigh",
  moderate: "tlsModerate",
  low: "tlsLow",
};

function DoseDots({ dose }: { dose: number }) {
  const steps = RAMP_UP_STEPS.map((s) => s.dose);
  const filled = steps.indexOf(dose) + 1;

  return (
    <div className="flex items-center gap-1">
      {steps.map((_, i) => (
        <span
          key={i}
          className={`
            inline-block rounded-full transition-all
            ${
              i < filled
                ? "bg-abhh-burgundy dark:bg-red-500"
                : "bg-gray-200 dark:bg-gray-700"
            }
            ${i === filled - 1 ? "w-3 h-3" : "w-2 h-2"}
          `}
        />
      ))}
      <span className="ml-1.5 text-[10px] font-bold text-gray-700 dark:text-gray-300">
        {dose} mg
      </span>
    </div>
  );
}

export function RampUpTable() {
  const t = useTranslations("calculator.rampUp");

  return (
    <div className="my-4">
      {/* Table */}
      <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-4 pt-4 pb-2">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px]">
            {t("title")}
          </p>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {RAMP_UP_STEPS.map((step) => (
            <div
              key={step.weekNum}
              className="flex items-center justify-between px-4 py-3 gap-3"
            >
              <div className="w-20 flex-shrink-0">
                <p className="text-[10px] font-semibold text-gray-700 dark:text-gray-300">
                  {t("week")} {step.weekNum}
                </p>
                <p className={`text-[9px] font-bold ${tlsColors[step.tlsRisk]}`}>
                  {t("tlsLabel")}: {t(TLS_LABEL_KEYS[step.tlsRisk])}
                </p>
              </div>
              <div className="flex-1">
                <DoseDots dose={step.dose} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TLS Warning */}
      <div className="mt-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700/50 px-4 py-3">
        <div className="flex items-start gap-2">
          <AlertTriangle size={14} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
          <div>
            <p className="text-[10px] font-bold text-red-700 dark:text-red-300 uppercase tracking-wide">
              {t("warningTitle")}
            </p>
            <p className="text-[10px] text-red-600 dark:text-red-400 mt-1 leading-relaxed">
              {t("warningText")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
