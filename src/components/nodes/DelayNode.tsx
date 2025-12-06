import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { Timer } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const DelayNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "Delay"}
      icon={Timer}
      color="border-node-delay bg-node-delay/30"
      selected={selected}
      shape="oval"
    >
      <p>Wait: <span className="font-medium">{data.seconds as number || 60}s</span></p>
    </NodeWrapper>
  );
});

DelayNode.displayName = "DelayNode";

export default DelayNode;
