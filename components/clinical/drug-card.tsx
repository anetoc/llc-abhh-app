"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type DrugCardProps = {
  name: string;
  className: string; // e.g., "BTKi", "BCL-2i"
  dose: string;
  route: string;
  monitoring: string[];
};

const classColors: Record<string, { bg: string; text: string }> = {
  BTKi: {
    bg: "bg-blue-100 dark:bg-blue-900/30",
    text: "text-blue-700 dark:text-blue-300",
  },
  "BCL-2i": {
    bg: "bg-purple-100 dark:bg-purple-900/30",
    text: "text-purple-700 dark:text-purple-300",
  },
  "Anti-CD20": {
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-700 dark:text-green-300",
  },
  Alquilante: {
    bg: "bg-orange-100 dark:bg-orange-900/30",
    text: "text-orange-700 dark:text-orange-300",
  },
  Análogo: {
    bg: "bg-teal-100 dark:bg-teal-900/30",
    text: "text-teal-700 dark:text-teal-300",
  },
};

function getClassColor(cls: string) {
  const key = Object.keys(classColors).find((k) =>
    cls.toLowerCase().includes(k.toLowerCase())
  );
  return (
    classColors[key ?? ""] ?? {
      bg: "bg-gray-100 dark:bg-gray-800",
      text: "text-gray-600 dark:text-gray-400",
    }
  );
}

export function DrugCard({
  name,
  className,
  dose,
  route,
  monitoring,
}: DrugCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = getClassColor(className);

  return (
    <div className="bg-white dark:bg-[#151829] dark:border dark:border-[#1e2240] rounded-2xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden my-3">
      {/* Header */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="w-full text-left px-4 pt-4 pb-3 flex items-start gap-3 active:bg-gray-50 dark:active:bg-white/5 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-extrabold text-gray-900 dark:text-gray-100">
              {name}
            </h3>
            <span
              className={`text-[9px] font-bold uppercase tracking-wider rounded-full px-2 py-0.5 ${color.bg} ${color.text}`}
            >
              {className}
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2 flex-wrap">
            <span
              className={`text-base font-extrabold tabular-nums leading-none ${color.text}`}
            >
              {dose}
            </span>
            <span className="text-[9px] text-gray-400 dark:text-gray-500 font-normal">{route}</span>
          </div>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-300 dark:text-gray-600 mt-0.5 flex-shrink-0 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expanded monitoring notes */}
      {expanded && (
        <div className="px-4 pb-4 pt-3">
          <div className="border-t border-gray-100 dark:border-gray-800 mb-3" />
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-2">
            Monitorização
          </p>
          <ul className="flex flex-col gap-1.5">
            {monitoring.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-abhh-burgundy dark:text-red-400 font-bold mt-0.5 flex-shrink-0 text-[10px]">
                  ·
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 leading-snug">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
