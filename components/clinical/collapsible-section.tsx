"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type CollapsibleSectionProps = {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  icon?: React.ReactNode;
  accentColor?: string;
  children: React.ReactNode;
};

export function CollapsibleSection({
  title,
  subtitle,
  defaultOpen = false,
  icon,
  accentColor = "#811519",
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="mb-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 bg-white dark:bg-[#151829] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 active:scale-[0.99] transition-all"
      >
        {icon && (
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <span style={{ color: accentColor }}>{icon}</span>
          </div>
        )}
        <div className="flex-1 text-left">
          <h3 className="text-section-title text-gray-900 dark:text-gray-100">{title}</h3>
          {subtitle && <p className="text-caption mt-0.5">{subtitle}</p>}
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[2000px] opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <div
          style={{
            transform: open ? "scale(1)" : "scale(0.98)",
            transition: "transform 200ms ease-out",
          }}
          className="px-4 pb-3 text-body text-gray-700 dark:text-gray-300 space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_li]:text-[12px] [&_li]:leading-relaxed [&_strong]:text-gray-900 [&_strong]:dark:text-gray-100"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
