import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { Brain } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const SentimentNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "Sentiment"}
      icon={Brain}
      color="border-node-sentiment bg-node-sentiment/30"
      selected={selected}
      shape="circle"
    >
      <p>Query: <span className="font-medium">{(data.query as string) || "Not set"}</span></p>
      <p>Source: <span className="font-medium">{(data.source as string) || "twitter"}</span></p>
    </NodeWrapper>
  );
});

SentimentNode.displayName = "SentimentNode";

export default SentimentNode;
