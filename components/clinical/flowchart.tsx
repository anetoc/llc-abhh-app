"use client";

import type { FlowNode } from "@/lib/flowchart-data";
import { FlowchartNode } from "./flowchart-node";

type FlowchartProps = {
  nodes: FlowNode[];
  title?: string;
  depth?: number;
};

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
          {/* Animated vertical connector */}
          <div className="flex justify-center">
            <div className="w-px h-5 bg-gradient-to-b from-gray-300 to-gray-200 dark:from-gray-600 dark:to-gray-700 flow-connector" />
          </div>

          {/* Branch container */}
          <div
            className={
              node.children.length > 1
                ? "flex flex-col gap-3 w-full"
                : "flex flex-col items-center w-full"
            }
          >
            {node.children.map((branch, idx) => (
              <div key={idx} className="flex flex-col items-center w-full">
                {/* Condition label as colored pill */}
                <div className="flex items-center gap-2 mb-1.5 px-2 w-full">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-700 min-w-[12px]" />
                  <span className="text-[8px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 text-center leading-tight max-w-[200px] px-2.5 py-1 rounded-full bg-gray-100/80 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
                    {branch.condition}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-700 min-w-[12px]" />
                </div>

                {/* Connector dot */}
                <div className="flex justify-center mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600 flow-connector" />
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
            ))}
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
        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[2px] mb-3 px-1">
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
