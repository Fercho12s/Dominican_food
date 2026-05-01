"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Leaf,
  Tags,
  ClipboardList,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    let resizeTimeout: NodeJS.Timeout;
    const checkDesktop = () => {
      const isDesktopWidth = window.innerWidth >= 768;
      setIsDesktop(isDesktopWidth);
      if (isDesktopWidth) setSidebarOpen(false);
    };

    checkDesktop();
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(checkDesktop, 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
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

      </motion.aside>
    </>
  );
};

export default AdminSidebar;
