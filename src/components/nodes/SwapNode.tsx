import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { ArrowLeftRight } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const SwapNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "Swap"}
      icon={ArrowLeftRight}
      color="border-node-swap bg-node-swap/30"
      selected={selected}
      shape="square"
    >
      <p>Pair: <span className="font-medium">{data.pair as string || "ETH/USDT"}</span></p>
      {(data.amount as number) > 0 && (
        <p>Amount: <span className="font-medium">{data.amount as number}</span></p>
      )}
    </NodeWrapper>
  );
});

SwapNode.displayName = "SwapNode";

export default SwapNode;
