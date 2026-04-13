// app/nosotros/page.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Star, Heart, MapPin, Phone, Clock } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";
import Footer from "@/components/footer/Footer";

// ─── Animaciones reutilizables ───
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// ─── HERO / SOBRE NOSOTROS ───
const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-background">
      {/* Decoración de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[250px] h-[250px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Columna izquierda - Contenido */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="relative z-10"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
              Nuestra Historia
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-[1.1] tracking-tight">
              Sabor dominicano{" "}
              <span className="relative inline-block">
                <span className="relative z-10">auténtico</span>
                <span className="absolute bottom-1 left-0 w-full h-2.5 bg-primary/30 -skew-x-3" />
              </span>
            </h1>
            <p className="mt-5 text-base text-muted-foreground leading-relaxed max-w-lg">
              Desde 2020, traemos el verdadero sazón dominicano a tu mesa. Cada plato es preparado con ingredientes frescos y el amor de nuestra cocina.
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-5">
              {[
                { value: "4+", label: "Años" },
                { value: "50K+", label: "Platos" },
                { value: "4.9", label: "Rating" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="border-l-2 border-primary/30 pl-3"
                >
                  <p className="text-xl lg:text-2xl font-black text-foreground">{stat.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Columna derecha - Imagen */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={scaleIn}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-h-[420px] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800"
                alt="Comida dominicana deliciosa"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            </div>
            {/* Badge flotante */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-xl p-3 flex items-center gap-2.5"
            >
              <div className="flex -space-x-1.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center"
                  >
                    <Star className="w-2.5 h-2.5 text-primary fill-primary" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">500+ reseñas</p>
                <p className="text-[10px] text-muted-foreground">Clientes felices</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── MISIÓN, VISIÓN, VALORES ───
const ValoresSection = () => {
  const valores = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Nuestra Misión",
      desc: "Brindar comida de calidad y un servicio excepcional que capture el auténtico sazón dominicano en cada bocado.",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Nuestra Visión",
      desc: "Ser el restaurante dominicano más reconocido y querido, llevando nuestra gastronomía a toda la comunidad.",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Nuestros Valores",
      desc: "Calidad sin compromiso, respeto por nuestros clientes, y una pasión genuina por la gastronomía dominicana.",
    },
  ];

  return (
    <section className="w-full bg-secondary/50 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Lo que nos define
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Nuestros <span className="text-primary">Valores</span>
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {valores.map((valor, i) => (
            <motion.div
              key={valor.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative bg-card rounded-3xl p-7 lg:p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-border/50"
            >
              <div className="mb-5 inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                {valor.icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2.5">{valor.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{valor.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── GALERÍA / EXPERIENCIA ───
const GaleriaSection = () => {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600",
      alt: "Plato saludable",
      span: "col-span-2 row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400",
      alt: "Pizza artesanal",
      span: "",
    },
    {
      src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=400",
      alt: "Plato gourmet",
      span: "",
    },
    {
      src: "https://images.unsplash.com/photo-1540189549336-e6e99c367ccfe?q=80&w=400",
      alt: "Ensalada fresca",
      span: "",
    },
    {
      src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=400",
      alt: "Postre delicioso",
      span: "",
    },
  ];

  return (
    <section className="w-full bg-background py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Nuestra cocina
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Una experiencia <span className="text-primary">visual</span>
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[160px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={scaleIn}
              className={`relative rounded-2xl overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── UBICACIÓN ───
const UbicacionSection = () => {
  return (
    <section className="w-full bg-secondary/50 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3">
            Encuéntranos
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground tracking-tight">
            Nuestra <span className="text-primary">Ubicación</span>
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 rounded-full bg-primary" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:col-span-2 space-y-5"
          >
            {[
              {
                icon: <MapPin className="w-5 h-5" />,
                title: "Dirección",
                info: "Av. George Washington #123, Santo Domingo, Rep. Dom.",
              },
              {
                icon: <Phone className="w-5 h-5" />,
                title: "Teléfono",
                info: "(809) 123-4567",
              },
              {
                icon: <Clock className="w-5 h-5" />,
                title: "Horario",
                info: "Lun - Sáb: 11:00 AM - 10:00 PM\nDomingo: 12:00 PM - 8:00 PM",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground whitespace-pre-line mt-0.5">
                    {item.info}
                  </p>
                </div>
              </div>
            ))}

            {/* Redes sociales */}
            <div className="pt-3">
              <p className="text-sm font-bold text-foreground mb-3">Síguenos</p>
              <div className="flex gap-3">
                {[
                  { icon: <FaFacebookF />, label: "Facebook" },
                  { icon: <FaInstagram />, label: "Instagram" },
                  { icon: <FaWhatsapp />, label: "WhatsApp" },
                  { icon: <FaTiktok />, label: "TikTok" },
                ].map((social) => (
                  <button
                    key={social.label}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-card border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:scale-105"
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mapa */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="lg:col-span-3"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121058.91746241851!2d-69.9654515!3d18.4812328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf89f1107ea5ab%3A0xd6c587423515767!2sSanto%20Domingo!5e0!3m2!1ses!2sdo!4v1710000000000!5m2!1ses!2sdo"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="grayscale-[30%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── PAGE PRINCIPAL ───
export default function Nosotros() {
  return (
    <main className="w-full bg-background antialiased overflow-x-hidden">
      <HeroSection />
      <ValoresSection />
      <GaleriaSection />
      <UbicacionSection />
      <Footer />
    </main>
  );
}
