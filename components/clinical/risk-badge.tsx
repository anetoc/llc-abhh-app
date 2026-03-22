type RiskBadgeProps = {
  level: "low" | "intermediate" | "high";
  label: string;
};

const riskStyles = {
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  intermediate: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function RiskBadge({ level, label }: RiskBadgeProps) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${riskStyles[level]}`}>
      {label}
    </span>
  );
}
