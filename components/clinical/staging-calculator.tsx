"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { getBinetStage, getRaiStage } from "@/lib/staging";

type Tab = "binet" | "rai";

const RISK_COLORS: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  low: {
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    border: "border-emerald-300 dark:border-emerald-700",
    text: "text-emerald-800 dark:text-emerald-200",
    dot: "bg-emerald-500",
  },
  intermediate: {
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-300 dark:border-amber-700",
    text: "text-amber-800 dark:text-amber-200",
    dot: "bg-amber-500",
  },
  high: {
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-300 dark:border-red-700",
    text: "text-red-800 dark:text-red-200",
    dot: "bg-red-500",
  },
};

function Toggle({
  label,
  sublabel,
  checked,
  onChange,
}: {
  label: string;
  sublabel?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={[
        "w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border transition-all duration-200 active:scale-[0.98] text-left",
        checked
          ? "border-abhh-burgundy/40 bg-abhh-burgundy/5 dark:bg-abhh-burgundy/10"
          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/40",
      ].join(" ")}
    >
      <div className="flex-1 min-w-0">
        <span
          className={[
            "block text-xs font-semibold leading-tight",
            checked
              ? "text-abhh-burgundy dark:text-red-400"
              : "text-gray-800 dark:text-gray-200",
          ].join(" ")}
        >
          {label}
        </span>
        {sublabel && (
          <span className="block text-[9px] text-gray-400 dark:text-gray-500 mt-0.5 leading-tight">
            {sublabel}
          </span>
        )}
      </div>
      {/* Toggle pill */}
      <div
        className={[
          "relative w-9 h-5 rounded-full transition-colors duration-200 flex-shrink-0",
          checked ? "bg-abhh-burgundy" : "bg-gray-200 dark:bg-gray-700",
        ].join(" ")}
      >
        <div
          className={[
            "absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200",
            checked ? "translate-x-[18px]" : "translate-x-0.5",
          ].join(" ")}
        />
      </div>
    </button>
  );
}

function ResultCard({
  stageLabel: stage,
  risk,
  medianSurvivalYears,
  t,
}: {
  stageLabel: string;
  risk: string;
  medianSurvivalYears: number;
  t: ReturnType<typeof useTranslations>;
}) {
  const colors = RISK_COLORS[risk] ?? RISK_COLORS.low;
  const riskLabel = t(`riskLevels.${risk}`);

  return (
    <div
      className={[
        "rounded-2xl border-2 p-4 transition-all duration-300",
        colors.bg,
        colors.border,
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        {/* Stage badge */}
        <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white/60 dark:bg-black/20 border border-current/10 flex items-center justify-center">
          <span className={["text-2xl font-black", colors.text].join(" ")}>
            {stage}
          </span>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0 pt-1">
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className={["w-2 h-2 rounded-full flex-shrink-0", colors.dot].join(" ")} />
            <span className={["text-[10px] font-bold uppercase tracking-wider", colors.text].join(" ")}>
              {riskLabel}
            </span>
          </div>
          <p className={["text-xs font-semibold leading-snug", colors.text].join(" ")}>
            {t("medianSurvival")}: <span className="font-extrabold">{medianSurvivalYears} {t("years")}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function StagingCalculator() {
  const t = useTranslations("calculator.staging");

  const [tab, setTab] = useState<Tab>("binet");

  // Binet state
  const [lymphoidAreas, setLymphoidAreas] = useState(false);
  const [binetAnemia, setBinetAnemia] = useState(false);
  const [binetThrombocytopenia, setBinetThrombocytopenia] = useState(false);

  // Rai state
  const [lymphocytosis, setLymphocytosis] = useState(false);
  const [lymphadenopathy, setLymphadenopathy] = useState(false);
  const [organomegaly, setOrganomegaly] = useState(false);
  const [raiAnemia, setRaiAnemia] = useState(false);
  const [raiThrombocytopenia, setRaiThrombocytopenia] = useState(false);

  const binetResult = getBinetStage({
    lymphoidAreas: lymphoidAreas ? 3 : 0,
    hasAnemia: binetAnemia,
    hasThrombocytopenia: binetThrombocytopenia,
  });

  const raiResult = getRaiStage({
    lymphocytosis,
    lymphadenopathy,
    organomegaly,
    anemia: raiAnemia,
    thrombocytopenia: raiThrombocytopenia,
  });

  const tabs: { key: Tab; label: string }[] = [
    { key: "binet", label: t("tabBinet") },
    { key: "rai", label: t("tabRai") },
  ];

  return (
    <div className="px-4 flex flex-col gap-4">
      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800/60 rounded-xl p-1">
        {tabs.map((tb) => (
          <button
            key={tb.key}
            type="button"
            onClick={() => setTab(tb.key)}
            className={[
              "flex-1 py-2 rounded-lg text-xs font-bold transition-all duration-200",
              tab === tb.key
                ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-gray-100"
                : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400",
            ].join(" ")}
          >
            {tb.label}
          </button>
        ))}
      </div>

      {/* Binet tab */}
      {tab === "binet" && (
        <div className="flex flex-col gap-3 animate-in fade-in duration-200">
          <Toggle
            label={t("binet.lymphoidAreas")}
            sublabel={t("binet.lymphoidAreasHelp")}
            checked={lymphoidAreas}
            onChange={setLymphoidAreas}
          />
          <Toggle
            label={t("binet.anemia")}
            checked={binetAnemia}
            onChange={setBinetAnemia}
          />
          <Toggle
            label={t("binet.thrombocytopenia")}
            checked={binetThrombocytopenia}
            onChange={setBinetThrombocytopenia}
          />

          <div className="pt-1">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
              {t("stage")}
            </p>
            <ResultCard
              stageLabel={binetResult.stage}
              risk={binetResult.risk}
              medianSurvivalYears={binetResult.medianSurvivalYears}
              t={t}
            />
          </div>
        </div>
      )}

      {/* Rai tab */}
      {tab === "rai" && (
        <div className="flex flex-col gap-3 animate-in fade-in duration-200">
          <Toggle
            label={t("rai.lymphocytosis")}
            checked={lymphocytosis}
            onChange={setLymphocytosis}
          />
          <Toggle
            label={t("rai.lymphadenopathy")}
            checked={lymphadenopathy}
            onChange={setLymphadenopathy}
          />
          <Toggle
            label={t("rai.organomegaly")}
            checked={organomegaly}
            onChange={setOrganomegaly}
          />
          <Toggle
            label={t("rai.anemia")}
            checked={raiAnemia}
            onChange={setRaiAnemia}
          />
          <Toggle
            label={t("rai.thrombocytopenia")}
            checked={raiThrombocytopenia}
            onChange={setRaiThrombocytopenia}
          />

          <div className="pt-1">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
              {t("stage")}
            </p>
            <ResultCard
              stageLabel={`${t("tabRai")} ${raiResult.stage}`}
              risk={raiResult.risk}
              medianSurvivalYears={raiResult.medianSurvivalYears}
              t={t}
            />
          </div>
        </div>
      )}
    </div>
  );
}
