import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Plus, Save, Rocket, PlayCircle, Undo2, Redo2, Upload, Download, Wallet, Settings, ArrowLeft, Workflow } from "lucide-react";
import { useState, useEffect } from "react";

interface TopNavbarProps {
  onTestRun?: () => void;
  onSave?: () => void;
  isSaving?: boolean;
  onNew?: () => void;
  onDeploy?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onImport?: () => void;
  onExport?: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onShowSavedWorkflows?: () => void;
}

const TopNavbar = ({ onTestRun, onSave, isSaving, onNew, onDeploy, onUndo, onRedo, onImport, onExport, canUndo, canRedo, onShowSavedWorkflows }: TopNavbarProps) => {
  const [walletAddress, setWalletAddress] = useState<string>('');

  useEffect(() => {
    const checkWallet = async () => {
      if (typeof window.ethereum !== 'undefined') {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setWalletAddress(accounts[0]);
          }
        } catch (error) {
          console.error('Error checking wallet:', error);
        }
      }
    };
    checkWallet();
  }, []);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('Please install MetaMask to connect your wallet');
    }
  };

  return (
    <nav className="h-14 bg-[#0a0e1a] border-b border-white/10 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src="/WhatsApp_Image_2025-12-06_at_22.42.08_71228f1e-removebg-preview.png" alt="OnTrade" className="h-10" />
          <span className="text-lg font-black text-white tracking-wider uppercase" style={{fontFamily: 'Orbitron, sans-serif'}}>OnTrade</span>
        </Link>
        
        <div className="h-6 w-px bg-white/10" />
        
        <Link to="/">
          <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onNew}>
          <Plus className="w-4 h-4 mr-1" />
          New
        </Button>
        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onSave} disabled={isSaving} data-save-btn>
          <Save className="w-4 h-4 mr-1" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
        {onShowSavedWorkflows && (
          <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onShowSavedWorkflows}>
            <Workflow className="w-4 h-4 mr-1" />
            Saved
          </Button>
        )}
        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onDeploy}>
          <Rocket className="w-4 h-4 mr-1" />
          Deploy
        </Button>
        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onTestRun}>
          <PlayCircle className="w-4 h-4 mr-1" />
          Test Run
        </Button>
        <div className="h-6 w-px bg-white/10" />
        <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 w-8 h-8" onClick={onUndo} disabled={!canUndo}>
          <Undo2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 w-8 h-8" onClick={onRedo} disabled={!canRedo}>
          <Redo2 className="w-4 h-4" />
        </Button>
        <div className="h-6 w-px bg-white/10" />
        <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 w-8 h-8" onClick={onImport}>
          <Upload className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 w-8 h-8" onClick={onExport}>
          <Download className="w-4 h-4" />
        </Button>
        <div className="h-6 w-px bg-white/10" />
        <Button variant="ghost" size="sm" className="text-white/70 hover:text-white hover:bg-white/10" onClick={connectWallet}>
          <Wallet className="w-4 h-4 mr-1" />
          {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : 'Connect'}
        </Button>
        <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 w-8 h-8">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </nav>
  );
};

export default TopNavbar;
