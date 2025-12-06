import { memo } from "react";
import { NodeProps } from "@xyflow/react";
import { TrendingUp } from "lucide-react";
import NodeWrapper from "./NodeWrapper";

const GetPriceNode = memo(({ data, selected }: NodeProps) => {
  return (
    <NodeWrapper
      label={data.label as string || "Get Price"}
      icon={TrendingUp}
      color="border-node-price bg-node-price/30"
      selected={selected}
      shape="rectangle"
    >
      <p>Token: <span className="font-medium">{data.token as string || "ETH"}</span></p>
    </NodeWrapper>
  );
});

GetPriceNode.displayName = "GetPriceNode";

export default GetPriceNode;
