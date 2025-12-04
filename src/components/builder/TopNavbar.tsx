import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap, Play, Save, Settings, ArrowLeft } from "lucide-react";

const TopNavbar = () => {
  return (
    <nav className="h-14 bg-navbar border-b border-border/50 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center">
            <Zap className="w-4 h-4 text-navy" />
          </div>
          <span className="font-display text-lg font-bold text-navy">OnTrade</span>
        </Link>
        
        <div className="h-6 w-px bg-border/50" />
        
        <Link to="/">
          <Button variant="ghost" size="sm" className="text-navy/70 hover:text-navy">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Save className="w-4 h-4 mr-1" />
          Save
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-1" />
          Settings
        </Button>
        <Button variant="teal" size="sm">
          <Play className="w-4 h-4 mr-1" />
          Run Agent
        </Button>
      </div>
    </nav>
  );
};

export default TopNavbar;
