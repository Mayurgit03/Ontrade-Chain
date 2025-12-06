import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload, Wallet } from "lucide-react";
import { useState, useEffect } from "react";

const MarketplaceNav = () => {
  const [walletAddress, setWalletAddress] = useState<string>("");

  useEffect(() => {
    checkWallet();
  }, []);

  const checkWallet = async () => {
    if (typeof window.ethereum !== "undefined") {
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        if (accounts.length > 0) setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Error checking wallet:", error);
      }
    }
  };

  const connectWallet = async () => {
    if (typeof window.ethereum !== "undefined") {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    } else {
      alert("Please install MetaMask");
    }
  };

  return (
    <nav className="h-16 bg-[#0f172a] border-b border-white/10 flex items-center justify-between px-6">
      <Link to="/" className="flex items-center gap-2">
        <img src="/WhatsApp_Image_2025-12-06_at_22.42.08_71228f1e-removebg-preview.png" alt="OnTrade" className="h-10" />
        <span className="text-xl font-black text-white" style={{fontFamily: 'Orbitron, sans-serif'}}>OnTrade</span>
      </Link>

      <div className="flex items-center gap-4">
        <Link to="/marketplace/upload">
          <Button className="bg-[#46cf78] hover:bg-[#3ab866] text-black font-semibold">
            <Upload className="w-4 h-4 mr-2" />
            Upload Strategy
          </Button>
        </Link>
        <Button onClick={connectWallet} variant="outline" className="border-white/20 text-white hover:bg-white/10">
          <Wallet className="w-4 h-4 mr-2" />
          {walletAddress ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}` : "Connect Wallet"}
        </Button>
      </div>
    </nav>
  );
};

export default MarketplaceNav;
