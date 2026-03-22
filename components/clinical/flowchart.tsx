"use client";

import type { FlowNode } from "@/lib/flowchart-data";
import { FlowchartNode } from "./flowchart-node";

type FlowchartProps = {
  nodes: FlowNode[];
  title?: string;
  depth?: number;
};

/* Map branch index to a color for visual distinction */
const branchColors = [
  { bg: "bg-emerald-100/80 dark:bg-emerald-900/40", text: "text-emerald-700 dark:text-emerald-300", border: "border-emerald-200/60 dark:border-emerald-700/40", dot: "bg-emerald-400 dark:bg-emerald-500", line: "from-emerald-300 to-emerald-200 dark:from-emerald-600 dark:to-emerald-700" },
  { bg: "bg-rose-100/80 dark:bg-rose-900/40", text: "text-rose-700 dark:text-rose-300", border: "border-rose-200/60 dark:border-rose-700/40", dot: "bg-rose-400 dark:bg-rose-500", line: "from-rose-300 to-rose-200 dark:from-rose-600 dark:to-rose-700" },
  { bg: "bg-sky-100/80 dark:bg-sky-900/40", text: "text-sky-700 dark:text-sky-300", border: "border-sky-200/60 dark:border-sky-700/40", dot: "bg-sky-400 dark:bg-sky-500", line: "from-sky-300 to-sky-200 dark:from-sky-600 dark:to-sky-700" },
  { bg: "bg-amber-100/80 dark:bg-amber-900/40", text: "text-amber-700 dark:text-amber-300", border: "border-amber-200/60 dark:border-amber-700/40", dot: "bg-amber-400 dark:bg-amber-500", line: "from-amber-300 to-amber-200 dark:from-amber-600 dark:to-amber-700" },
];

function FlowchartTree({
  node,
  depth = 0,
}: {
  node: FlowNode;
  depth?: number;
}) {
  return (
    <div className="flex flex-col items-center w-full">
      <FlowchartNode node={node} depth={depth} />

      {node.children && node.children.length > 0 && (
        <div className="w-full mt-1">
          {/* Thicker vertical connector with dot */}
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 bg-gradient-to-b from-gray-300 to-gray-200 dark:from-gray-600 dark:to-gray-700 flow-connector" />
            <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 flow-connector" />
            <div className="w-0.5 h-2 bg-gradient-to-b from-gray-200 to-transparent dark:from-gray-700 dark:to-transparent" />
          </div>

          {/* Branch container */}
          <div
            className={
              node.children.length > 1
                ? "flex flex-col gap-3 w-full"
                : "flex flex-col items-center w-full"
            }
          >
            {node.children.map((branch, idx) => {
              const color = branchColors[idx % branchColors.length];
              return (
                <div key={idx} className="flex flex-col items-center w-full">
                  {/* Condition label as colored pill */}
                  <div className="flex items-center gap-2 mb-1.5 px-2 w-full">
                    <div className={`h-0.5 flex-1 bg-gradient-to-r ${color.line} min-w-[12px] rounded-full`} />
                    <span className={`text-[8px] font-bold uppercase tracking-wider text-center leading-tight max-w-[220px] px-2.5 py-1 rounded-full backdrop-blur-sm border ${color.bg} ${color.text} ${color.border}`}>
                      {branch.condition}
                    </span>
                    <div className={`h-0.5 flex-1 bg-gradient-to-r ${color.line} min-w-[12px] rounded-full`} />
                  </div>

                  {/* Connector dot */}
                  <div className="flex justify-center mb-1">
                    <div className={`w-2 h-2 rounded-full ${color.dot} flow-connector`} />
                  </div>

                  {/* Branch nodes */}
                  <div className="flex flex-col items-center w-full gap-1.5">
                    {branch.nodes.map((childNode) => (
                      <FlowchartTree
                        key={childNode.id}
                        node={childNode}
                        depth={depth + 1}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function Flowchart({ nodes, title }: FlowchartProps) {
  return (
    <div className="my-4 w-full">
      {title && (
        <p className="text-label mb-3 px-1">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-1.5">
        {nodes.map((node) => (
          <FlowchartTree key={node.id} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
