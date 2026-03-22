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
          {/* Vertical connector from node to branches */}
          <div className="flex justify-center">
            <div className="w-px h-4 bg-gray-300 dark:bg-gray-600" />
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
                {/* Condition label */}
                <div className="flex items-center gap-1.5 mb-1 px-2">
                  <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700 min-w-[12px]" />
                  <span className="text-[9px] font-semibold text-gray-500 dark:text-gray-400 text-center leading-tight max-w-[180px]">
                    {branch.condition}
                  </span>
                  <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700 min-w-[12px]" />
                </div>

                {/* Branch nodes — recursive */}
                <div className="flex flex-col items-center w-full gap-1">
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
      <div className="flex flex-col gap-1">
        {nodes.map((node) => (
          <FlowchartTree key={node.id} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
