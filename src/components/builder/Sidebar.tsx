import { 
  Home, 
  Workflow, 
  History, 
  Settings, 
  HelpCircle,
  Wallet,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "Dashboard", active: false },
  { icon: Workflow, label: "Workflows", active: true },
  { icon: History, label: "Logs", active: false },
  { icon: Wallet, label: "Wallet", active: false },
  { icon: FileText, label: "Templates", active: false },
];

const bottomItems = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
];

const Sidebar = () => {
  return (
    <aside className="w-16 bg-sidebar flex flex-col items-center py-4 border-r border-sidebar-foreground/10">
      <div className="flex-1 flex flex-col items-center gap-2">
        {menuItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="icon"
            className={cn(
              "w-10 h-10 rounded-xl text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-foreground/10",
              item.active && "bg-teal/20 text-teal"
            )}
            title={item.label}
          >
            <item.icon className="w-5 h-5" />
          </Button>
        ))}
      </div>
      
      <div className="flex flex-col items-center gap-2">
        {bottomItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="icon"
            className="w-10 h-10 rounded-xl text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-foreground/10"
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
