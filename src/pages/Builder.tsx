import { useState, useCallback, useRef } from "react";
import {
  ReactFlow,
  Controls,
  MiniMap,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  ReactFlowProvider,
  ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import TopNavbar from "@/components/builder/TopNavbar";
import Sidebar from "@/components/builder/Sidebar";
import NodePalette from "@/components/builder/NodePalette";
import PropertiesPanel from "@/components/builder/PropertiesPanel";
import WorkflowTabs from "@/components/builder/WorkflowTabs";

// Custom nodes
import GetPriceNode from "@/components/nodes/GetPriceNode";
import SentimentNode from "@/components/nodes/SentimentNode";
import AIReasonNode from "@/components/nodes/AIReasonNode";
import CompareNode from "@/components/nodes/CompareNode";
import SwapNode from "@/components/nodes/SwapNode";
import DelayNode from "@/components/nodes/DelayNode";

const nodeTypes = {
  getPrice: GetPriceNode,
  sentiment: SentimentNode,
  aiReason: AIReasonNode,
  compare: CompareNode,
  swap: SwapNode,
  delay: DelayNode,
};

const initialNodes: Node[] = [
  {
    id: "1",
    type: "getPrice",
    position: { x: 100, y: 200 },
    data: { token: "ETH", label: "Get ETH Price" },
  },
  {
    id: "2",
    type: "sentiment",
    position: { x: 400, y: 150 },
    data: { query: "ETH market", label: "Twitter Sentiment" },
  },
  {
    id: "3",
    type: "aiReason",
    position: { x: 700, y: 200 },
    data: { provider: "OpenAI", label: "AI Decision" },
  },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true },
  { id: "e2-3", source: "2", target: "3", animated: true },
];

const Builder = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [workflows, setWorkflows] = useState([
    { id: "1", name: "Workflow 1" },
  ]);
  const [activeWorkflow, setActiveWorkflow] = useState("1");

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");
      if (!type || !reactFlowInstance || !reactFlowWrapper.current) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const nodeData = getNodeDefaultData(type);
      const newNode: Node = {
        id: `${Date.now()}`,
        type,
        position,
        data: nodeData,
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const updateNodeData = useCallback(
    (nodeId: string, newData: Record<string, unknown>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, ...newData } };
          }
          return node;
        })
      );
      if (selectedNode?.id === nodeId) {
        setSelectedNode((prev) => prev ? { ...prev, data: { ...prev.data, ...newData } } : null);
      }
    },
    [setNodes, selectedNode]
  );

  const addWorkflow = useCallback(() => {
    const newId = `${Date.now()}`;
    setWorkflows((wfs) => [...wfs, { id: newId, name: `Workflow ${wfs.length + 1}` }]);
    setActiveWorkflow(newId);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-canvas overflow-hidden">
      <TopNavbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <WorkflowTabs
            workflows={workflows}
            activeWorkflow={activeWorkflow}
            setActiveWorkflow={setActiveWorkflow}
            addWorkflow={addWorkflow}
          />
          
          <div className="flex-1 flex overflow-hidden">
            <NodePalette />
            
            <div ref={reactFlowWrapper} className="flex-1 workflow-canvas">
              <ReactFlowProvider>
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={onConnect}
                  onInit={setReactFlowInstance}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                  onNodeClick={onNodeClick}
                  onPaneClick={onPaneClick}
                  nodeTypes={nodeTypes}
                  fitView
                  className="bg-canvas"
                >
                  <Controls className="!bottom-4 !left-4" />
                  <MiniMap 
                    className="!bottom-4 !right-4"
                    nodeColor={(node) => {
                      switch (node.type) {
                        case "getPrice": return "hsl(142, 70%, 85%)";
                        case "sentiment": return "hsl(280, 60%, 85%)";
                        case "aiReason": return "hsl(200, 80%, 85%)";
                        case "compare": return "hsl(45, 90%, 85%)";
                        case "swap": return "hsl(168, 70%, 85%)";
                        case "delay": return "hsl(0, 60%, 88%)";
                        default: return "hsl(0, 0%, 90%)";
                      }
                    }}
                  />
                  <Background gap={20} size={1} color="hsl(50, 30%, 85%)" />
                </ReactFlow>
              </ReactFlowProvider>
            </div>
            
            {selectedNode && (
              <PropertiesPanel
                node={selectedNode}
                updateNodeData={updateNodeData}
                onClose={() => setSelectedNode(null)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

function getNodeDefaultData(type: string): Record<string, unknown> {
  switch (type) {
    case "getPrice":
      return { token: "ETH", label: "Get Price" };
    case "sentiment":
      return { query: "", source: "twitter", label: "Sentiment" };
    case "aiReason":
      return { provider: "OpenAI", prompt: "", label: "AI Reason" };
    case "compare":
      return { operator: ">", threshold: 5, label: "Compare" };
    case "swap":
      return { pair: "ETH/USDT", amount: 0, label: "Swap" };
    case "delay":
      return { seconds: 60, label: "Delay" };
    default:
      return { label: "Node" };
  }
}

export default Builder;
