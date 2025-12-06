import { 
  Home, 
  Workflow, 
  History, 
  Settings, 
  HelpCircle,
  Wallet,
  FileText,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "Dashboard", active: false, link: "/" },
  { icon: Workflow, label: "Workflows", active: true, action: 'workflows' },
  { icon: TrendingUp, label: "Live Trade", active: false, link: "/live-trade" },
  { icon: History, label: "Logs", active: false },
  { icon: Wallet, label: "Wallet", active: false },
  { icon: FileText, label: "Templates", active: false },
];

const bottomItems = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
];

interface SidebarProps {
  onShowWorkflows?: () => void;
}

const Sidebar = ({ onShowWorkflows }: SidebarProps) => {
  return (
    <aside className="w-16 bg-[#0f172a] flex flex-col items-center py-4 border-r border-white/10">
      <div className="flex-1 flex flex-col items-center gap-2">
        {menuItems.map((item) => {
          if (item.link && item.action !== 'workflows') {
            return (
              <a key={item.label} href={item.link}>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "w-10 h-10 rounded-xl text-white/60 hover:text-white hover:bg-white/10",
                    item.active && "bg-[#46cf78]/20 text-[#46cf78]"
                  )}
                  title={item.label}
                >
                  <item.icon className="w-5 h-5" />
                </Button>
              </a>
            );
          }
          return (
            <Button
              key={item.label}
              variant="ghost"
              size="icon"
              onClick={() => item.action === 'workflows' && onShowWorkflows?.()}
              className={cn(
                "w-10 h-10 rounded-xl text-white/60 hover:text-white hover:bg-white/10",
                item.active && "bg-[#46cf78]/20 text-[#46cf78]"
              )}
              title={item.label}
            >
              <item.icon className="w-5 h-5" />
            </Button>
          );
        })}
      </div>
      
      <div className="flex flex-col items-center gap-2">
        {bottomItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-xl text-white/60 hover:text-white hover:bg-white/10"
            title={item.label}
          >
            <item.icon className="w-5 h-5" />
          </Button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
