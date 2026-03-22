"use client";

import { useState } from "react";
import type { FlowNode } from "@/lib/flowchart-data";

type FlowchartNodeProps = {
  node: FlowNode;
  depth?: number;
};

const nodeStyles: Record<
  FlowNode["type"],
  { wrapper: string; icon: string; iconColor: string }
> = {
  decision: {
    wrapper:
      "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/50",
    icon: "⬡",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  action: {
    wrapper:
      "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700/50",
    icon: "▶",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  result: {
    wrapper:
      "bg-gradient-to-br from-[#811519]/10 to-[#c41e24]/5 dark:from-[#811519]/30 dark:to-[#c41e24]/10 border border-[#811519]/30 dark:border-[#811519]/50",
    icon: "●",
    iconColor: "text-abhh-burgundy dark:text-red-400",
  },
  observation: {
    wrapper:
      "bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700",
    icon: "○",
    iconColor: "text-gray-400 dark:text-gray-500",
  },
};

const labelStyles: Record<FlowNode["type"], string> = {
  decision:
    "text-amber-900 dark:text-amber-100 font-semibold",
  action: "text-blue-900 dark:text-blue-100 font-semibold",
  result:
    "text-[#811519] dark:text-red-300 font-bold",
  observation: "text-gray-600 dark:text-gray-400 font-medium italic",
};

const typeLabel: Record<FlowNode["type"], string> = {
  decision: "DECISÃO",
  action: "CONDUTA",
  result: "TRATAMENTO",
  observation: "OBSERVAÇÃO",
};

export function FlowchartNode({ node, depth = 0 }: FlowchartNodeProps) {
  const [expanded, setExpanded] = useState(false);
  const styles = nodeStyles[node.type];
  const hasDetail = Boolean(node.detail);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Node card */}
      <button
        onClick={() => hasDetail && setExpanded((v) => !v)}
        disabled={!hasDetail}
        aria-expanded={expanded}
        className={`
          w-full text-left rounded-xl px-3 py-2.5 transition-all
          ${styles.wrapper}
          ${hasDetail ? "active:scale-[0.98] cursor-pointer" : "cursor-default"}
          ${depth > 0 ? "max-w-[90%]" : ""}
        `}
      >
        <div className="flex items-start gap-2">
          <span
            className={`text-[10px] font-bold mt-0.5 flex-shrink-0 ${styles.iconColor}`}
          >
            {styles.icon}
          </span>
          <div className="flex-1 min-w-0">
            <p
              className={`text-[9px] font-bold uppercase tracking-widest mb-0.5 ${styles.iconColor} opacity-70`}
            >
              {typeLabel[node.type]}
              {hasDetail && (
                <span className="ml-1 opacity-60">{expanded ? "▲" : "▼"}</span>
              )}
            </p>
            <p className={`text-[11px] leading-snug ${labelStyles[node.type]}`}>
              {node.label}
            </p>
          </div>
        </div>

        {/* Expanded detail */}
        {expanded && node.detail && (
          <div className="mt-2 pt-2 border-t border-current/10">
            <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-relaxed">
              {node.detail}
            </p>
          </div>
        )}
      </button>
    </div>
  );
}
