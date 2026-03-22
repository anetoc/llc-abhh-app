"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";

// ── Section wrapper ──────────────────────────────────────────────────────────

type SectionCardProps = {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
};

export function EmergencySectionCard({ title, icon, children }: SectionCardProps) {
  return (
    <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_6px_rgba(0,0,0,0.08)] overflow-hidden mb-4">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/5">
        {icon}
        <h2 className="text-xs font-extrabold text-gray-900 dark:text-gray-100 uppercase tracking-wide">
          {title}
        </h2>
      </div>
      <div className="px-4 py-3">{children}</div>
    </div>
  );
}

// ── Severity badge ────────────────────────────────────────────────────────────

type Severity = "high" | "medium" | "low";

const severityStyles: Record<Severity, { badge: string; dot: string; tKey: string }> = {
  high: {
    badge: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800",
    dot: "bg-red-500",
    tKey: "severityHigh",
  },
  medium: {
    badge: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
    dot: "bg-amber-500",
    tKey: "severityMedium",
  },
  low: {
    badge: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800",
    dot: "bg-green-500",
    tKey: "severityLow",
  },
};

export function SeverityBadge({ level }: { level: Severity }) {
  const t = useTranslations("calculator.emergency");
  const s = severityStyles[level];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider rounded-full px-2.5 py-0.5 ${s.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dot}`} />
      {t(s.tKey)}
    </span>
  );
}

// ── TLS Risk row ──────────────────────────────────────────────────────────────

type TlsRiskRowProps = {
  level: Severity;
  criteria: string;
  action: string;
};

export function TlsRiskRow({ level, criteria, action }: TlsRiskRowProps) {
  return (
    <div className="flex flex-col gap-1 py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-2">
        <SeverityBadge level={level} />
      </div>
      <p className="text-[10px] font-semibold text-gray-800 dark:text-gray-200 leading-snug">{criteria}</p>
      <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-snug">{action}</p>
    </div>
  );
}

// ── Key value highlight (big bold value) ─────────────────────────────────────

type KeyValueProps = {
  label: string;
  value: string;
  valueColor?: string;
};

export function KeyValue({ label, value, valueColor = "text-red-600 dark:text-red-400" }: KeyValueProps) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <span className="text-[10px] text-gray-600 dark:text-gray-400 flex-1 pr-3">{label}</span>
      <span className={`text-sm font-extrabold tabular-nums flex-shrink-0 ${valueColor}`}>{value}</span>
    </div>
  );
}

// ── Inline warning ────────────────────────────────────────────────────────────

type WarningLevel = "danger" | "caution" | "info";

const warningStyles: Record<WarningLevel, { wrapper: string; icon: ReactNode }> = {
  danger: {
    wrapper: "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200",
    icon: <AlertTriangle size={12} className="text-red-500 flex-shrink-0 mt-0.5" />,
  },
  caution: {
    wrapper: "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200",
    icon: <AlertCircle size={12} className="text-amber-500 flex-shrink-0 mt-0.5" />,
  },
  info: {
    wrapper: "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200",
    icon: <Info size={12} className="text-blue-500 flex-shrink-0 mt-0.5" />,
  },
};

type InlineWarningProps = {
  level: WarningLevel;
  children: ReactNode;
};

export function InlineWarning({ level, children }: InlineWarningProps) {
  const s = warningStyles[level];
  return (
    <div className={`flex items-start gap-2 rounded-xl px-3 py-2 mt-2 mb-1 text-[10px] leading-snug ${s.wrapper}`}>
      {s.icon}
      <span>{children}</span>
    </div>
  );
}

// ── Pre-surgery suspension table ──────────────────────────────────────────────

type SuspensionRow = {
  drug: string;
  days: string;
  note?: string;
};

export function SuspensionTable() {
  const t = useTranslations("calculator.emergency");

  const suspensionData: SuspensionRow[] = [
    { drug: "Ibrutinib", days: `3–7 ${t("days")}`, note: t("beforeProcedures") },
    { drug: "Acalabrutinib", days: `3 ${t("days")}`, note: t("beforeProcedures") },
    { drug: "Zanubrutinib", days: `7 ${t("days")}`, note: t("beforeProcedures") },
    { drug: "Venetoclax", days: "—", note: t("notRequired") },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="grid grid-cols-[1fr_auto] gap-2 px-3 py-2 bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-gray-800">
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{t("drug")}</span>
        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest text-right">{t("suspend")}</span>
      </div>
      {suspensionData.map((row) => (
        <div
          key={row.drug}
          className="grid grid-cols-[1fr_auto] gap-2 items-center px-3 py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0"
        >
          <div>
            <p className="text-[11px] font-bold text-gray-900 dark:text-gray-100">{row.drug}</p>
            {row.note && (
              <p className="text-[9px] text-gray-400 dark:text-gray-500 leading-tight mt-0.5">{row.note}</p>
            )}
          </div>
          <span className="text-[13px] font-extrabold text-red-600 dark:text-red-400 tabular-nums text-right">
            {row.days}
          </span>
        </div>
      ))}
      <div className="px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-[9px] text-blue-700 dark:text-blue-300">
        {t("restart")}
      </div>
    </div>
  );
}

// ── Drug interaction row ──────────────────────────────────────────────────────

type InteractionSeverity = "avoid" | "caution" | "note";

const interactionStyles: Record<InteractionSeverity, { pill: string; tKey: string }> = {
  avoid: {
    pill: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
    tKey: "interactionAvoid",
  },
  caution: {
    pill: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
    tKey: "interactionCaution",
  },
  note: {
    pill: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    tKey: "interactionNote",
  },
};

type InteractionRowProps = {
  drug: string;
  severity: InteractionSeverity;
  detail: string;
};

export function InteractionRow({ drug, severity, detail }: InteractionRowProps) {
  const t = useTranslations("calculator.emergency");
  const s = interactionStyles[severity];
  return (
    <div className="flex items-start gap-2.5 py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <span className={`text-[8px] font-black uppercase tracking-wider rounded-md px-1.5 py-0.5 flex-shrink-0 mt-0.5 ${s.pill}`}>
        {t(s.tKey)}
      </span>
      <div>
        <p className="text-[11px] font-bold text-gray-900 dark:text-gray-100">{drug}</p>
        <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-snug">{detail}</p>
      </div>
    </div>
  );
}
