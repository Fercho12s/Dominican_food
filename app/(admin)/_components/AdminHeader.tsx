"use client";

import { usePathname } from "next/navigation";
import { Bell, Moon, Sun } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ADMIN_NAV_ITEMS } from "@/lib/admin";
import { useTheme } from "next-themes";

export default function AdminHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  // Get current page title
  const pageLabel = ADMIN_NAV_ITEMS.find(
    (item) => item.href === pathname || pathname.startsWith(item.href)
  )?.label || "Aureon Admin";

  return (
    <header className="h-16 border-b border-[#2a2a2a] bg-[#0f0f0f]/50 backdrop-blur sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-white capitalize">
          {pageLabel}
        </h1>
        <p className="text-xs text-gray-500">
          {new Date().toLocaleDateString("es-DO", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-400 hover:text-white hover:bg-[#2a2a2a] relative"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ff9f03]"></span>
        </Button>

        {/* User Info */}
        <div className="hidden sm:flex items-center gap-3 ml-4 pl-4 border-l border-[#2a2a2a]">
          <div className="text-right">
            <p className="text-sm font-medium text-white">Admin</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#ff9f03] flex items-center justify-center text-black font-bold text-sm">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
