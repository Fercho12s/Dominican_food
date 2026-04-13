"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Menu, X, LogIn, ChefHat } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Menú", href: "/menu" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => pathname === href;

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
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center">
                <ChefHat size={24} className="text-[#ff9f03]" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-foreground leading-none">
                  Aureon
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground leading-none mt-0.5">
                  Restaurant
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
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

              {/* Login Button - minimalista */}
              <Link
                href="/login"
                className="group flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-[#ff9f03]"
              >
                <LogIn size={16} />
                <span>Login</span>
              </Link>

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
              <div className="mt-3 border-t border-border pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-foreground/80 transition-colors hover:text-[#ff9f03]"
                >
                  <LogIn size={16} />
                  <span>Iniciar Sesión</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
