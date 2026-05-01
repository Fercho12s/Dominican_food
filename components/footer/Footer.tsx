"use client";
import { motion } from "framer-motion";
import Link from "next/link";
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

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="relative bg-[#171717] text-white">
      {/* Wave decoration */}
      <div
        className="absolute -top-1 left-0 right-0 h-12 bg-[#FAFAF8]"
        style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }}
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pt-20 pb-8">
        {/* Main Footer Content */}
        <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-4">
          {/* Brand Column */}
          <div className="xl:col-span-1">
            <motion.div
              className="mb-6 flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ff9f03]">
                <ChefHat size={20} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tight leading-none">
                  Aureon
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40 leading-none mt-0.5">
                  Restaurant
                </span>
              </div>
            </motion.div>
            <p className="mb-6 text-sm leading-relaxed text-white/50">
              Auténtica cocina dominicana con ingredientes frescos y de calidad.
              Cada plato cuenta una historia de tradición y sabor.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-white/50 transition-colors hover:bg-[#ff9f03] hover:text-white"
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
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Inicio", href: "/" },
                { label: "Nosotros", href: "/nosotros" },
                { label: "Menú", href: "/menu" },
                { label: "Contacto", href: "/contacto" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-[#ff9f03]"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5"
                    />
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule Column */}
          <div>
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35 flex items-center gap-1.5">
              <Clock size={13} />
              Horarios
            </h3>
            <ul className="space-y-3">
              {[
                { day: "Lunes - Viernes", hours: "11:00 AM - 10:00 PM" },
                { day: "Sábados", hours: "12:00 PM - 11:00 PM" },
                { day: "Domingos", hours: "12:00 PM - 9:00 PM" },
              ].map((schedule) => (
                <li key={schedule.day} className="flex flex-col">
                  <span className="text-sm font-medium text-white/60">
                    {schedule.day}
                  </span>
                  <span className="text-xs text-white/35">
                    {schedule.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#ff9f03]/70" />
                <span className="text-sm text-white/50">
                  Av. Winston Churchill #45,
                  <br />
                  Santo Domingo, Rep. Dom.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="shrink-0 text-[#ff9f03]/70" />
                <a
                  href="tel:+18095551234"
                  className="text-sm text-white/50 transition-colors hover:text-[#ff9f03]"
                >
                  (809) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-[#ff9f03]/70" />
                <a
                  href="mailto:info@aureon.com"
                  className="text-sm text-white/50 transition-colors hover:text-[#ff9f03]"
                >
                  info@aureon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-white/[0.06] pt-7">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="flex items-center gap-1.5 text-xs text-white/30">
              © {currentYear} Aureon Restaurant. Hecho con
              <Heart size={11} className="fill-[#ff9f03] text-[#ff9f03]" />
              en Santo Domingo
            </p>
            <div className="flex gap-5">
              <Link
                href="#"
                className="text-xs text-white/30 transition-colors hover:text-[#ff9f03]"
              >
                Privacidad
              </Link>
              <Link
                href="#"
                className="text-xs text-white/30 transition-colors hover:text-[#ff9f03]"
              >
                Términos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
