"use client";

import { useState, useRef, useEffect } from "react";
import type { FlowNode } from "@/lib/flowchart-data";
import { HelpCircle, ArrowRight, Target, Eye, ChevronDown } from "lucide-react";

type FlowchartNodeProps = {
  node: FlowNode;
  depth?: number;
};

const nodeStyles: Record<
  FlowNode["type"],
  { wrapper: string; borderColor: string; iconBg: string; iconColor: string; icon: typeof HelpCircle; pillBg: string; pillText: string }
> = {
  decision: {
    wrapper:
      "bg-amber-50/80 dark:bg-amber-900/15 border border-amber-200/60 dark:border-amber-700/30 shadow-[0_2px_8px_rgba(217,169,56,0.08)]",
    borderColor: "border-l-amber-400 dark:border-l-amber-500",
    iconBg: "bg-amber-100 dark:bg-amber-900/40",
    iconColor: "text-amber-600 dark:text-amber-400",
    pillBg: "bg-amber-100 dark:bg-amber-900/50",
    pillText: "text-amber-700 dark:text-amber-300",
    icon: HelpCircle,
  },
  action: {
    wrapper:
      "bg-blue-50/80 dark:bg-blue-900/15 border border-blue-200/60 dark:border-blue-700/30 shadow-[0_2px_8px_rgba(59,130,246,0.08)]",
    borderColor: "border-l-blue-400 dark:border-l-blue-500",
    iconBg: "bg-blue-100 dark:bg-blue-900/40",
    iconColor: "text-blue-600 dark:text-blue-400",
    pillBg: "bg-blue-100 dark:bg-blue-900/50",
    pillText: "text-blue-700 dark:text-blue-300",
    icon: ArrowRight,
  },
  result: {
    wrapper:
      "bg-gradient-to-br from-[#811519]/8 to-[#c41e24]/4 dark:from-[#811519]/20 dark:to-[#c41e24]/10 border border-[#811519]/20 dark:border-[#811519]/30 shadow-[0_2px_8px_rgba(129,21,25,0.08)]",
    borderColor: "border-l-[#811519] dark:border-l-red-500",
    iconBg: "bg-[#811519]/10 dark:bg-[#811519]/30",
    iconColor: "text-abhh-burgundy dark:text-red-400",
    pillBg: "bg-[#811519]/10 dark:bg-[#811519]/30",
    pillText: "text-[#811519] dark:text-red-300",
    icon: Target,
  },
  observation: {
    wrapper:
      "bg-gray-50/80 dark:bg-gray-800/30 border border-gray-200/60 dark:border-gray-700/30 shadow-[0_1px_4px_rgba(0,0,0,0.04)]",
    borderColor: "border-l-gray-300 dark:border-l-gray-600",
    iconBg: "bg-gray-100 dark:bg-gray-800/60",
    iconColor: "text-gray-400 dark:text-gray-500",
    pillBg: "bg-gray-100 dark:bg-gray-800/60",
    pillText: "text-gray-500 dark:text-gray-400",
    icon: Eye,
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
  decision: "DECISAO",
  action: "CONDUTA",
  result: "TRATAMENTO",
  observation: "OBSERVACAO",
};

export function FlowchartNode({ node, depth = 0 }: FlowchartNodeProps) {
  const [expanded, setExpanded] = useState(false);
  const [detailHeight, setDetailHeight] = useState(0);
  const detailRef = useRef<HTMLDivElement>(null);
  const styles = nodeStyles[node.type];
  const hasDetail = Boolean(node.detail);
  const NodeIcon = styles.icon;

  useEffect(() => {
    if (detailRef.current) {
      setDetailHeight(detailRef.current.scrollHeight);
    }
  }, [expanded, node.detail]);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Node card with left accent border */}
      <button
        onClick={() => hasDetail && setExpanded((v) => !v)}
        disabled={!hasDetail}
        aria-expanded={expanded}
        className={`
          w-full text-left rounded-2xl px-3 py-2.5 transition-all duration-300
          backdrop-blur-sm border-l-[3px]
          ${styles.wrapper}
          ${styles.borderColor}
          ${hasDetail ? "active:scale-[0.98] cursor-pointer hover:shadow-md" : "cursor-default"}
          ${depth > 0 ? "max-w-[92%]" : ""}
        `}
      >
        <div className="flex items-start gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${styles.iconBg}`}>
            <NodeIcon size={16} className={styles.iconColor} strokeWidth={2.5} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[7px] font-bold uppercase tracking-[0.12em] ${styles.pillBg} ${styles.pillText}`}>
                {typeLabel[node.type]}
              </span>
              {hasDetail && (
                <ChevronDown
                  size={10}
                  className={`${styles.iconColor} opacity-50 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                />
              )}
            </div>
            <p className={`text-[11px] leading-snug ${labelStyles[node.type]}`}>
              {node.label}
            </p>
          </div>
        </div>

        {/* Animated expand/collapse detail */}
        <div
          ref={detailRef}
          className="overflow-hidden transition-all duration-300 ease-out"
          style={{
            maxHeight: expanded ? `${detailHeight}px` : "0px",
            opacity: expanded ? 1 : 0,
          }}
        >
          {node.detail && (
            <div className="mt-2 pt-2 border-t border-current/10">
              <p className="text-[10px] text-gray-600 dark:text-gray-400 leading-relaxed opacity-80">
                {node.detail}
              </p>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
