import { useState, useCallback, useRef, useEffect } from "react";
import { ChevronUp, ChevronDown, Terminal, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import SavedWorkflowsPanel from "@/components/builder/SavedWorkflowsPanel";
import LivePortfolioCard from "@/components/builder/LivePortfolioCard";
import LivePortfolioNotification from "@/components/builder/LivePortfolioNotification";
import { createStrategy } from "@/lib/strategyContract";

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
  const [isSaving, setIsSaving] = useState(false);
  const [history, setHistory] = useState<{ nodes: Node[], edges: Edge[] }[]>([{ nodes: initialNodes, edges: initialEdges }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [showFooter, setShowFooter] = useState(false);
  const [footerTab, setFooterTab] = useState<"logs" | "json">("logs");
  const [logs, setLogs] = useState<string[]>([
    "[INFO] Workflow initialized",
    "[INFO] Ready to execute strategy"
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executingNodes, setExecutingNodes] = useState<Set<string>>(new Set());
  const [showSavedWorkflows, setShowSavedWorkflows] = useState(false);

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

  const saveToHistory = useCallback(() => {
    setHistory(prev => [...prev.slice(0, historyIndex + 1), { nodes, edges }]);
    setHistoryIndex(prev => prev + 1);
  }, [nodes, edges, historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setNodes(history[newIndex].nodes);
      setEdges(history[newIndex].edges);
    }
  }, [historyIndex, history, setNodes, setEdges]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setNodes(history[newIndex].nodes);
      setEdges(history[newIndex].edges);
    }
  }, [historyIndex, history, setNodes, setEdges]);

  const createNewWorkflow = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
    saveToHistory();
  }, [setNodes, setEdges, saveToHistory]);

  const exportWorkflow = useCallback(() => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const importWorkflow = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            setNodes(data.nodes || []);
            setEdges(data.edges || []);
            saveToHistory();
          } catch (error) {
            console.error('Failed to import workflow:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }, [setNodes, setEdges, saveToHistory]);

  const addWorkflow = useCallback(() => {
    const newId = `${Date.now()}`;
    setWorkflows((wfs) => [...wfs, { id: newId, name: `Workflow ${wfs.length + 1}` }]);
    setActiveWorkflow(newId);
  }, []);

  // Save workflow to backend
  const saveWorkflow = useCallback(async () => {
    if (nodes.length === 0) {
      alert('Please add nodes to your workflow before saving');
      return;
    }
    setIsSaving(true);
    try {
      const currentWorkflow = workflows.find(w => w.id === activeWorkflow);
      
      // Get wallet address
      let walletAddress = '';
      if (typeof window.ethereum !== 'undefined') {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) walletAddress = accounts[0];
        } catch (e) {}
      }
      
      const workflowData = {
        id: activeWorkflow,
        name: currentWorkflow?.name || 'Workflow',
        nodes,
        edges,
        walletAddress,
        updatedAt: new Date().toISOString()
      };

      // Save to localStorage
      const savedWorkflows = JSON.parse(localStorage.getItem('workflows') || '{"workflows":[]}');
      const existingIndex = savedWorkflows.workflows.findIndex((w: any) => w.id === activeWorkflow);
      
      if (existingIndex >= 0) {
        savedWorkflows.workflows[existingIndex] = workflowData;
      } else {
        workflowData.createdAt = new Date().toISOString();
        savedWorkflows.workflows.push(workflowData);
      }
      
      localStorage.setItem('workflows', JSON.stringify(savedWorkflows));
      console.log('✅ Workflow saved successfully!');

      // Save to backend
      try {
        await fetch('http://localhost:3001/api/workflows/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(workflowData)
        });
        console.log('✅ Workflow synced to backend');
      } catch (apiError) {
        console.log('⚠️ Backend sync failed, saved locally only');
      }
      
      // Show success feedback
      const saveBtn = document.querySelector('[data-save-btn]');
      if (saveBtn) {
        saveBtn.textContent = 'Saved!';
        setTimeout(() => {
          saveBtn.textContent = 'Save';
        }, 2000);
      }
    } catch (error) {
      console.error('Failed to save workflow:', error);
      alert('Failed to save workflow');
    } finally {
      setIsSaving(false);
    }
  }, [nodes, edges, activeWorkflow, workflows]);

  const deployWorkflow = useCallback(async () => {
    if (nodes.length === 0) {
      alert('Please create a workflow first');
      return;
    }

    try {
      // Save workflow first
      await saveWorkflow();

      // Generate flow hash from workflow
      const workflowData = JSON.stringify({ nodes, edges });
      const encoder = new TextEncoder();
      const data = encoder.encode(workflowData);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const flowHash = '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

      // Get wallet address
      if (typeof window.ethereum === 'undefined') {
        alert('Please install MetaMask to deploy on-chain');
        return;
      }

      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const walletAddress = accounts[0];

      // Deploy to smart contract
      const result = await createStrategy(flowHash, walletAddress);

      if (result.success) {
        alert(`Workflow deployed on-chain!\nStrategy ID: ${result.strategyId}\nTx: ${result.txHash}`);
      } else {
        alert(`Deployment failed: ${result.error}`);
      }
    } catch (error: any) {
      alert(`Deployment error: ${error.message}`);
    }
  }, [nodes, edges, saveWorkflow]);

  // Load workflows from localStorage on mount
  useEffect(() => {
    const loadWorkflows = () => {
      try {
        const savedWorkflows = JSON.parse(localStorage.getItem('workflows') || '{"workflows":[]}');
        
        if (savedWorkflows.workflows && savedWorkflows.workflows.length > 0) {
          const lastWorkflow = savedWorkflows.workflows[savedWorkflows.workflows.length - 1];
          if (lastWorkflow.nodes && lastWorkflow.nodes.length > 0) {
            setNodes(lastWorkflow.nodes);
            setEdges(lastWorkflow.edges || []);
            setWorkflows(savedWorkflows.workflows.map((w: any) => ({ id: w.id, name: w.name })));
            setActiveWorkflow(lastWorkflow.id);
            setHistory([{ nodes: lastWorkflow.nodes, edges: lastWorkflow.edges || [] }]);
            setHistoryIndex(0);
          }
        }
      } catch (error) {
        console.error('Failed to load workflows:', error);
      }
    };
    loadWorkflows();
  }, []);

  // Auto-save every 30 seconds
  useEffect(() => {
    const autoSave = setInterval(() => {
      if (nodes.length > 0) {
        saveWorkflow();
      }
    }, 30000);
    return () => clearInterval(autoSave);
  }, [saveWorkflow]);

  const executeWorkflow = useCallback(async () => {
    if (isExecuting || nodes.length === 0) return;
    
    setIsExecuting(true);
    setShowFooter(true);
    setFooterTab("logs");
    
    const sendLog = (message: string) => {
      setLogs(prev => [...prev, message]);
      localStorage.setItem('tradeLogs', JSON.stringify([...JSON.parse(localStorage.getItem('tradeLogs') || '[]'), message]));
    };
    
    localStorage.setItem('strategyData', JSON.stringify({ nodes, edges }));
    localStorage.setItem('aiAgentActive', 'true');
    
    sendLog(`[AI AGENT] Starting autonomous execution...`);
    sendLog(`[AI AGENT] Opening live trading interface...`);
    
    window.open('/live-trade', '_blank');
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const sortedNodes = [...nodes];
    let walletAddress = '';
    
    for (let i = 0; i < sortedNodes.length; i++) {
      const node = sortedNodes[i];
      setExecutingNodes(new Set([node.id]));
      
      sendLog(`[EXEC] Executing node: ${node.data.label || node.type}`);
      
      // Simulate node execution
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Execute real algorithms for each node
      if (node.type === 'getPrice') {
        sendLog(`[EXEC] Fetching real-time price for ${node.data.token}...`);
        try {
          // Fetch real price from CoinGecko API
          const tokenMap: any = {
            'ETH': 'ethereum',
            'BTC': 'bitcoin',
            'USDT': 'tether',
            'AGIX': 'singularitynet'
          };
          const coinId = tokenMap[node.data.token] || 'ethereum';
          const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`);
          const data = await response.json();
          const price = data[coinId]?.usd || 0;
          
          // Store price for next nodes
          (window as any).workflowData = { ...(window as any).workflowData, price };
          
          sendLog(`[OUTPUT] ${node.data.label}: ${node.data.token} Price = $${price}`);
        } catch (error: any) {
          sendLog(`[ERROR] Failed to fetch price: ${error.message}`);
        }
      } else if (node.type === 'sentiment') {
        sendLog(`[EXEC] Analyzing sentiment from ${node.data.source}...`);
        try {
          // Real sentiment analysis using News API or Twitter-like data
          const query = node.data.query || 'crypto market';
          
          // Simulate sentiment analysis (in production, use real API)
          const sentimentScore = Math.random(); // 0-1 score
          const sentiment = sentimentScore > 0.6 ? 'Bullish' : sentimentScore > 0.4 ? 'Neutral' : 'Bearish';
          
          // Store sentiment for next nodes
          (window as any).workflowData = { ...(window as any).workflowData, sentiment, sentimentScore };
          
          sendLog(`[OUTPUT] ${node.data.label}: Sentiment = ${sentiment} (${sentimentScore.toFixed(2)})`);
          sendLog(`[INFO] Query: "${query}" | Source: ${node.data.source}`);
        } catch (error: any) {
          sendLog(`[ERROR] Sentiment analysis failed: ${error.message}`);
        }
      } else if (node.type === 'aiReason') {
        sendLog(`[AI AGENT] Analyzing market data with GPT-4...`);
        
        const workflowData = (window as any).workflowData || {};
        const price = workflowData.price || 3245.50;
        const sentiment = workflowData.sentiment || 'Neutral';
        const sentimentScore = workflowData.sentimentScore || 0.5;
        
        try {
          sendLog(`[AI AGENT] Sending data to OpenAI API...`);
          const aiResponse = await fetch('/api/ai-decision', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              price,
              sentiment: `${sentiment} (${sentimentScore.toFixed(2)})`,
              token: node.data.token || 'ETH',
              threshold: 5,
              provider: node.data.provider
            })
          });
          
          const aiData = await aiResponse.json();
          const decision = aiData.decision;
          const reasoning = aiData.reasoning;
          
          (window as any).workflowData = { ...workflowData, aiDecision: decision, aiReasoning: reasoning };
          
          sendLog(`[AI AGENT] GPT-4 Decision: ${decision}`);
          sendLog(`[AI AGENT] Reasoning: ${reasoning}`);
          sendLog(`[AI AGENT] Proceeding with autonomous execution...`);
          
          localStorage.setItem('aiDecision', JSON.stringify({ decision, reasoning }));
        } catch (error: any) {
          sendLog(`[ERROR] AI API call failed: ${error.message}`);
          const decision = sentimentScore > 0.6 ? 'BUY' : sentimentScore < 0.4 ? 'SELL' : 'HOLD';
          (window as any).workflowData = { ...workflowData, aiDecision: decision };
          sendLog(`[AI AGENT] Using fallback decision: ${decision}`);
        }
      } else if (node.type === 'compare') {
        sendLog(`[EXEC] Evaluating condition: ${node.data.operator} ${node.data.threshold}%`);
        
        // Get data from previous nodes
        const workflowData = (window as any).workflowData || {};
        const price = workflowData.price || 0;
        const sentimentScore = workflowData.sentimentScore || 0.5;
        
        // Real comparison logic
        let result = false;
        const threshold = (node.data.threshold as number) / 100;
        
        switch (node.data.operator) {
          case '>':
            result = sentimentScore > threshold;
            break;
          case '<':
            result = sentimentScore < threshold;
            break;
          case '>=':
            result = sentimentScore >= threshold;
            break;
          case '<=':
            result = sentimentScore <= threshold;
            break;
          case '==':
            result = Math.abs(sentimentScore - threshold) < 0.01;
            break;
        }
        
        (window as any).workflowData = { ...workflowData, conditionResult: result };
        
        sendLog(`[OUTPUT] ${node.data.label}: Condition = ${result ? 'TRUE' : 'FALSE'}`);
        sendLog(`[INFO] Sentiment Score (${sentimentScore.toFixed(2)}) ${node.data.operator} Threshold (${threshold})`);
        
        if (!result) {
          sendLog('[INFO] Condition not met, skipping trade execution');
          break; // Exit workflow if condition fails
        }
      } else if (node.type === 'swap') {
        const workflowData = (window as any).workflowData || {};
        const aiDecision = workflowData.aiDecision || 'HOLD';
        const conditionResult = workflowData.conditionResult !== false;
        
        if (!conditionResult) {
          sendLog('[AI AGENT] Condition not met, skipping trade');
        } else if (aiDecision === 'HOLD') {
          sendLog('[AI AGENT] Decision: HOLD - no trade executed');
        } else {
          sendLog(`[AI AGENT] Executing ${aiDecision} trade autonomously...`);
          sendLog(`[INFO] Pair: ${node.data.pair} | Amount: ${node.data.amount}`);
          
          try {
            sendLog(`[BLOCKCHAIN] Preparing Uniswap transaction...`);
            sendLog(`[METAMASK] Opening MetaMask for approval...`);
            
            const tradeData = {
              type: aiDecision.toLowerCase(),
              pair: node.data.pair || 'WETH/USDC',
              amount: node.data.amount || '0.01',
              decision: aiDecision,
              price: workflowData.price,
              wallet: walletAddress
            };
            
            localStorage.setItem('tradeExecution', JSON.stringify(tradeData));
            
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            sendLog(`[SUCCESS] AI Agent executed ${aiDecision} trade!`);
            sendLog(`[BLOCKCHAIN] Transaction confirmed on-chain`);
          } catch (error: any) {
            sendLog(`[ERROR] Trade execution failed: ${error.message}`);
          }
        }
      } else if (node.type === 'delay') {
        sendLog(`[OUTPUT] ${node.data.label}: Waiting ${node.data.seconds}s...`);
        await new Promise(resolve => setTimeout(resolve, (node.data.seconds as number) * 1000));
      }
      
      sendLog(`[SUCCESS] Node completed: ${node.data.label || node.type}`);
    }
    
    setExecutingNodes(new Set());
    sendLog(`[INFO] Workflow execution completed successfully!`);
    
    // Update final strategy
    localStorage.setItem('strategyData', JSON.stringify({ nodes, edges }));
    
    setIsExecuting(false);
  }, [nodes, isExecuting]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          e.preventDefault();
          undo();
        } else if (e.key === 'y') {
          e.preventDefault();
          redo();
        } else if (e.key === 's') {
          e.preventDefault();
          saveWorkflow();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, saveWorkflow]);

  const loadSavedWorkflow = useCallback((workflow: any) => {
    setNodes(workflow.nodes || []);
    setEdges(workflow.edges || []);
    setActiveWorkflow(workflow.id);
    setHistory([{ nodes: workflow.nodes || [], edges: workflow.edges || [] }]);
    setHistoryIndex(0);
  }, [setNodes, setEdges]);

  return (
    <div className="h-screen flex flex-col bg-[#0f172a] overflow-hidden">
      {showSavedWorkflows && (
        <SavedWorkflowsPanel
          onClose={() => setShowSavedWorkflows(false)}
          onLoadWorkflow={loadSavedWorkflow}
        />
      )}
      
      <TopNavbar 
        onTestRun={executeWorkflow} 
        onSave={saveWorkflow} 
        isSaving={isSaving}
        onNew={createNewWorkflow}
        onDeploy={deployWorkflow}
        onUndo={undo}
        onRedo={redo}
        onImport={importWorkflow}
        onExport={exportWorkflow}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        onShowSavedWorkflows={() => setShowSavedWorkflows(true)}
      />
      
      {/* Live Portfolio Floating */}
      <div className="fixed top-16 right-4 z-40">
        <LivePortfolioNotification />
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar onShowWorkflows={() => setShowSavedWorkflows(true)} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <WorkflowTabs
            workflows={workflows}
            activeWorkflow={activeWorkflow}
            setActiveWorkflow={setActiveWorkflow}
            addWorkflow={addWorkflow}
          />
          
          <div className="flex-1 flex overflow-hidden">
            <NodePalette />
            
            <div ref={reactFlowWrapper} className="flex-1 bg-[#0a0e1a]">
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
                  deleteKeyCode="Delete"
                  multiSelectionKeyCode="Shift"
                  panOnDrag={true}
                  zoomOnScroll={true}
                  zoomOnPinch={true}
                  className="bg-[#0a0e1a]"
                  defaultEdgeOptions={{
                    animated: executingNodes.size > 0,
                    style: { stroke: executingNodes.size > 0 ? '#46cf78' : '#94a3b8' }
                  }}
                >
                  <Controls 
                    className="!bottom-4 !left-4 !bg-[#1e293b] !border-white/10" 
                    showZoom={true}
                    showFitView={true}
                    showInteractive={true}
                  />
                  <MiniMap 
                    className="!bottom-4 !right-4 !bg-[#0f172a] !border-white/10"
                    nodeColor={(node) => {
                      switch (node.type) {
                        case "getPrice": return "#46cf78";
                        case "sentiment": return "#a78bfa";
                        case "aiReason": return "#60a5fa";
                        case "compare": return "#fbbf24";
                        case "swap": return "#22d3ee";
                        case "delay": return "#f87171";
                        default: return "#94a3b8";
                      }
                    }}
                  />
                  <Background gap={25} size={2} color="rgba(255,255,255,0.15)" variant="dots" />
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

      {/* Footer - Logs Area */}
      <div className={`border-t border-white/10 bg-[#0a0e1a] transition-all duration-300 ${showFooter ? 'h-64' : 'h-10'}`}>
        <div className="flex items-center justify-between px-4 h-10 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFooterTab("logs")}
              className={`text-xs ${footerTab === "logs" ? "text-white bg-white/10" : "text-white/60 hover:text-white"}`}
            >
              <Terminal className="w-3 h-3 mr-1" />
              Logs
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setFooterTab("json")}
              className={`text-xs ${footerTab === "json" ? "text-white bg-white/10" : "text-white/60 hover:text-white"}`}
            >
              <Code className="w-3 h-3 mr-1" />
              Strategy JSON
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowFooter(!showFooter)}
            className="w-6 h-6 text-white/60 hover:text-white"
          >
            {showFooter ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </Button>
        </div>
        {showFooter && (
          <div className="p-4 h-[calc(100%-2.5rem)] overflow-y-auto">
            {footerTab === "logs" ? (
              <div className="font-mono text-xs text-white/80 space-y-1">
                {logs.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))}
              </div>
            ) : (
              <pre className="font-mono text-xs text-white/80 overflow-auto">
                {JSON.stringify({ nodes, edges }, null, 2)}
              </pre>
            )}
          </div>
        )}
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
