import { Link, useLocation } from "wouter";
import { 
  ChefHat, 
  LayoutDashboard, 
  UtensilsCrossed, 
  ClipboardList, 
  Tags, 
  Tablets, 
  MessageSquare, 
  LogOut, 
  Bell, 
  Sun, 
  Moon 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/menu", label: "Menú", icon: UtensilsCrossed },
    { href: "/types", label: "Tipos", icon: Tags },
    { href: "/ingredients", label: "Ingredientes", icon: Tablets },
    { href: "/orders", label: "Órdenes", icon: ClipboardList },
    { href: "/assistant", label: "Asistente", icon: MessageSquare },
  ];

  const handleLogout = () => {
    localStorage.removeItem("aureon_token");
    localStorage.removeItem("aureon_refresh_token");
    toast.success("Sesión cerrada");
    setLocation("/login");
  };

  // Extract email from token if possible, or use a default
  // For now, since we don't have a specific "get current user" hook that returns email easily without extra calls
  // we'll just show a generic placeholder or try to get it from local storage if saved.
  const userEmail = "admin@aureon.do"; 

  return (
    <div className="min-h-[100dvh] flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 fixed inset-y-0 left-0 bg-sidebar border-r border-sidebar-border hidden md:flex flex-col z-20">
        <div className="p-6 flex items-center gap-3 text-sidebar-primary">
          <ChefHat className="h-8 w-8" />
          <span className="font-serif text-2xl font-bold tracking-tight">Aureon</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}>
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">AD</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-sidebar-foreground truncate">Administrador</p>
              <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-sidebar-foreground" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-[100dvh]">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10 flex items-center justify-between px-6">
          <div className="flex-1 flex items-center">
            <h1 className="text-lg font-semibold capitalize">
              {navItems.find(i => i.href === location)?.label || "Aureon"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-card"></span>
            </Button>
          </div>
        </header>
        <div className="flex-1 p-6 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
