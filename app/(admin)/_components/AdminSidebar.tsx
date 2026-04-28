"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Tags,
  Tablets,
  ClipboardList,
  BarChart3,
  LogOut,
  ChefHat,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ADMIN_NAV_ITEMS } from "@/lib/admin";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap = {
  LayoutDashboard,
  UtensilsCrossed,
  Tags,
  Tablets,
  ClipboardList,
  BarChart3,
};

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Sesión cerrada");
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="w-64 fixed inset-y-0 left-0 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border-r border-[#2a2a2a] hidden md:flex flex-col z-20">
        {/* Logo */}
        <div className="p-6 flex items-center gap-3 text-white">
          <ChefHat className="h-8 w-8 text-[#ff9f03]" />
          <span className="font-serif text-xl font-bold">Aureon</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {ADMIN_NAV_ITEMS.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            const isActive = pathname === item.href || pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#ff9f03] text-black shadow-lg shadow-[#ff9f03]/20"
                    : "text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
                )}
              >
                <IconComponent className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-[#2a2a2a]">
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Cerrar sesión
          </Button>
        </div>
      </aside>

      {/* Mobile Navigation Placeholder */}
      <div className="md:hidden h-16 bg-[#1a1a1a] border-b border-[#2a2a2a] flex items-center px-4 gap-2">
        <ChefHat className="h-6 w-6 text-[#ff9f03]" />
        <span className="font-serif font-bold text-white">Aureon Admin</span>
      </div>
    </>
  );
}
