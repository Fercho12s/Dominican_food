"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Menu, X, LogIn, ChefHat, LogOut, User, LayoutDashboard, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Menú", href: "/menu" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => pathname === href;
  const userInitial = user?.email?.[0]?.toUpperCase() ?? "U";

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm shadow-black/5"
            : "bg-background"
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center">
                <ChefHat size={24} className="text-[#ff9f03]" strokeWidth={1.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground leading-none">
                Aureon
              </span>
            </Link>

            {/* Desktop Navigation - Centered */}
            <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative py-2 text-sm font-medium text-foreground/70 transition-colors duration-300 hover:text-foreground"
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.div
                      layoutId="navUnderline"
                      className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-[#ff9f03]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                </Link>
              ))}
              {user && (
                <>
                  <div className="h-6 w-px bg-border" />
                  <Link
                    href="/admin"
                    className="relative py-2 text-sm font-medium text-[#ff9f03] transition-colors duration-300 hover:text-[#ff9f03]/80 flex items-center gap-1.5"
                  >
                    <LayoutDashboard size={16} />
                    Admin
                    {(pathname.startsWith("/admin")) && (
                      <motion.div
                        layoutId="adminUnderline"
                        className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-[#ff9f03]"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                  </Link>
                </>
              )}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-6">
              {/* Location */}
              <div className="hidden lg:flex items-center gap-1.5 text-muted-foreground">
                <MapPin size={14} />
                <span className="text-sm font-medium">Santo Domingo</span>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-px h-5 bg-border" />

              {/* Auth Section */}
              {!isLoading && (
                user ? (
                  <div className="relative" ref={menuRef}>
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center gap-2 group"
                      aria-label="Menú de usuario"
                    >
                      <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold ring-2 ring-primary/20 group-hover:ring-primary/50 transition-all">
                        {userInitial}
                      </div>
                    </button>

                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: -4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-12 bg-card rounded-2xl shadow-xl border border-border/60 p-3 min-w-[200px] z-50"
                        >
                          <div className="flex items-center gap-2.5 px-2 py-2 mb-1">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold flex-shrink-0">
                              {userInitial}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-foreground truncate">
                                {user.email?.split("@")[0]}
                              </p>
                              <p className="text-[10px] text-muted-foreground truncate">
                                {user.email}
                              </p>
                            </div>
                          </div>
                          <div className="border-t border-border/50 my-1.5" />
                          <Link
                            href="/admin/mis-ordenes"
                            onClick={() => setShowUserMenu(false)}
                            className="w-full flex items-center gap-2 px-2 py-2 text-sm text-foreground hover:bg-secondary rounded-xl transition-colors"
                          >
                            <ShoppingBag size={14} />
                            Tus Órdenes
                          </Link>
                          <button
                            onClick={() => { logout(); setShowUserMenu(false); }}
                            className="w-full flex items-center gap-2 px-2 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                          >
                            <LogOut size={14} />
                            Cerrar sesión
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="group flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-[#ff9f03]"
                  >
                    <LogIn size={16} />
                    <span>Login</span>
                  </Link>
                )
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex h-9 w-9 items-center justify-center text-foreground/70 transition-colors md:hidden hover:text-foreground"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-x-0 top-20 z-40 mx-6 rounded-2xl border border-border/50 bg-white p-6 shadow-xl shadow-black/5 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                    isActive(item.href)
                      ? "text-[#ff9f03]"
                      : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive(item.href) && (
                    <div className="h-1 w-6 rounded-full bg-[#ff9f03]" />
                  )}
                </Link>
              ))}
              {user && (
                <>
                  <div className="my-1 border-t border-border" />
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                      pathname.startsWith("/admin")
                        ? "text-[#ff9f03]"
                        : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2"><LayoutDashboard size={14} />Admin</span>
                    {pathname.startsWith("/admin") && (
                      <div className="h-1 w-6 rounded-full bg-[#ff9f03]" />
                    )}
                  </Link>
                </>
              )}
              <div className="mt-3 border-t border-border pt-4">
                {user ? (
                  <div>
                    <div className="flex items-center gap-2.5 px-4 py-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                        {userInitial}
                      </div>
                      <p className="text-xs text-foreground truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => { logout(); setMobileMenuOpen(false); }}
                      className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Cerrar sesión</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-[#ff9f03]"
                  >
                    <LogIn size={16} />
                    <span>Iniciar Sesión</span>
                  </Link>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
