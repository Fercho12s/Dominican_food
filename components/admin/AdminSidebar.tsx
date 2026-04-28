"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ChefHat,
  LayoutDashboard,
  UtensilsCrossed,
  Leaf,
  Tags,
  ClipboardList,
  BarChart3,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Productos", href: "/admin/productos", icon: UtensilsCrossed },
  { label: "Ingredientes", href: "/admin/ingredientes", icon: Leaf },
  { label: "Tipos", href: "/admin/tipos", icon: Tags },
  { label: "Órdenes", href: "/admin/ordenes", icon: ClipboardList },
  { label: "Analíticas", href: "/admin/analytics", icon: BarChart3 },
];

const AdminSidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
        aria-label="Toggle sidebar"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay (mobile) */}
      {sidebarOpen && !isDesktop && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={isDesktop ? { x: 0 } : { x: sidebarOpen ? 0 : -256 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 z-40 h-screen w-64 bg-sidebar border-r border-border/50 flex flex-col md:static md:translate-x-0 md:relative"
      >
        {/* Logo */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-border/50">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
            <ChefHat size={24} className="text-[#ff9f03]" strokeWidth={1.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-sidebar-foreground">
            Aureon
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  active
                    ? "bg-secondary text-[#ff9f03]"
                    : "text-sidebar-foreground/70 hover:bg-secondary/50 hover:text-sidebar-foreground"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="ml-auto h-2 w-2 rounded-full bg-[#ff9f03]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer - User Info & Logout */}
        <div className="border-t border-border/50 p-4 space-y-3">
          <div className="px-2">
            <p className="text-xs font-semibold text-sidebar-foreground truncate">
              {user?.email?.split("@")[0]}
            </p>
            <p className="text-[10px] text-sidebar-foreground/60 truncate">
              {user?.email}
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              setSidebarOpen(false);
            }}
            className="w-full flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut size={16} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default AdminSidebar;
