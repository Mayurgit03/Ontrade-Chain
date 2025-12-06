import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { GitCompare } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const CompareNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "Compare"}
      icon={GitCompare}
      color="border-node-compare bg-node-compare/30"
      selected={selected}
      shape="diamond"
    >
      <p>Condition: <span className="font-medium">{data.operator as string} {data.threshold as number}%</span></p>
    </NodeWrapper>
  );
});

CompareNode.displayName = "CompareNode";

export default CompareNode;
