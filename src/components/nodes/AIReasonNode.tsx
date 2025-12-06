import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { Bot } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const AIReasonNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "AI Reason"}
      icon={Bot}
      color="border-node-ai bg-node-ai/30"
      selected={selected}
      shape="circle"
    >
      <p>Provider: <span className="font-medium">{data.provider as string || "OpenAI"}</span></p>
    </NodeWrapper>
  );
});

AIReasonNode.displayName = "AIReasonNode";

export default AIReasonNode;
