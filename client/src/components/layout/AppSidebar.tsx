import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Calendar, 
  Settings, 
  Clock, 
  User,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/schedule", label: "Schedule", icon: Calendar },
    { href: "/availability", label: "Availability", icon: Clock },
    { href: "/profile", label: "Profile", icon: User },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-64 h-screen fixed left-0 top-0 p-4 hidden md:flex flex-col gap-8 z-10">
      <div className="px-4 py-2 flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
          <Sparkles size={18} strokeWidth={2.5} />
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-foreground">Sync.ai</span>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          
          return (
            <Link key={link.href} href={link.href}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group cursor-pointer",
                isActive 
                  ? "bg-white shadow-sm text-primary font-medium" 
                  : "text-muted-foreground hover:bg-white/50 hover:text-foreground"
              )}>
                <Icon 
                  size={20} 
                  className={cn(
                    "transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )} 
                />
                {link.label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10">
        <p className="text-xs font-medium text-primary mb-1">Pro Plan</p>
        <div className="w-full bg-primary/20 h-1.5 rounded-full overflow-hidden mb-2">
          <div className="bg-primary h-full w-[70%]" />
        </div>
        <p className="text-[10px] text-muted-foreground">70% of monthly booking limit</p>
      </div>
    </div>
  );
}
