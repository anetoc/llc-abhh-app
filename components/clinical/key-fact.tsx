type KeyFactProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export function KeyFact({ label, value, highlight = false }: KeyFactProps) {
  return (
    <div className={`flex items-baseline justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0 ${highlight ? "bg-abhh-burgundy/5 -mx-2 px-2 rounded-lg" : ""}`}>
      <span className="text-[11px] text-gray-500 dark:text-gray-400">{label}</span>
      <span className={`text-[11px] font-semibold ${highlight ? "text-abhh-burgundy dark:text-red-400" : "text-gray-900 dark:text-gray-100"}`}>{value}</span>
    </div>
  );
}
