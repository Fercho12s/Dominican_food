"use client";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChefHat,
  Facebook,
  Instagram,
  Twitter,
  ArrowRight,
  Heart,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Inicio", href: "#inicio" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Menú", href: "#menu" },
    { label: "Reservaciones", href: "#reservaciones" },
    { label: "Contacto", href: "#contacto" },
  ];

  const schedules = [
    { day: "Lunes - Viernes", hours: "11:00 AM - 10:00 PM" },
    { day: "Sábados", hours: "12:00 PM - 11:00 PM" },
    { day: "Domingos", hours: "12:00 PM - 9:00 PM" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="relative bg-foreground text-background">
      {/* Wave decoration */}
      <div className="absolute -top-1 left-0 right-0 h-16 bg-background" style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }} />

      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-8 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-4">
          {/* Brand Column */}
          <div className="xl:col-span-1">
            <motion.div
              className="mb-6 flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff9f03] shadow-sm">
                <ChefHat size={24} className="text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight leading-none">
                  Aureon
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-background/60 leading-none mt-0.5">
                  Restaurant
                </span>
              </div>
            </motion.div>
            <p className="mb-6 text-sm leading-relaxed text-background/70">
              Auténtica cocina dominicana con ingredientes frescos y de calidad.
              Cada plato cuenta una historia de tradición y sabor.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background/80 transition-colors hover:bg-[#ff9f03] hover:text-white"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-background/70 transition-colors hover:text-[#ff9f03]"
                  >
                    <ArrowRight size={14} className="opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                    <span className="-translate-x-2 transition-transform group-hover:translate-x-0">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule Column */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Clock size={16} />
              Horarios
            </h3>
            <ul className="space-y-4">
              {schedules.map((schedule) => (
                <li key={schedule.day} className="flex flex-col">
                  <span className="text-sm font-medium text-background/90">
                    {schedule.day}
                  </span>
                  <span className="text-xs text-background/60">
                    {schedule.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#ff9f03]" />
                <span className="text-sm text-background/70">
                  Av. Winston Churchill #45,
                  <br />
                  Santo Domingo, Rep. Dom.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#ff9f03]" />
                <a
                  href="tel:+18095551234"
                  className="text-sm text-background/70 transition-colors hover:text-[#ff9f03]"
                >
                  (809) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-[#ff9f03]" />
                <a
                  href="mailto:info@aureon.com"
                  className="text-sm text-background/70 transition-colors hover:text-[#ff9f03]"
                >
                  info@aureon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="flex items-center gap-1.5 text-xs text-background/50">
              © {currentYear} Aureon Restaurant. Hecho con
              <Heart size={12} className="fill-[#ff9f03] text-[#ff9f03]" />
              en Santo Domingo
            </p>
            <div className="flex gap-6">
              <a
                href="#privacidad"
                className="text-xs text-background/50 transition-colors hover:text-[#ff9f03]"
              >
                Política de Privacidad
              </a>
              <a
                href="#terminos"
                className="text-xs text-background/50 transition-colors hover:text-[#ff9f03]"
              >
                Términos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
