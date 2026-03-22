type SurvivalBarProps = {
  percentage: number; // 0-100
  label: string;
  color?: string;
};

export function SurvivalBar({ percentage, label, color = "#19a855" }: SurvivalBarProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-[11px] font-bold tabular-nums min-w-[40px] text-right" style={{ color }}>
        {label}
      </span>
    </div>
  );
}
