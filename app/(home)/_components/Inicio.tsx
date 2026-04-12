"use client";

import React from "react";
import {
  Star,
  ArrowRight,
  UtensilsCrossed,
  Truck,
  CalendarDays,
  Heart,
  Quote,
  ChefHat,
  Flame,
  Leaf,
  Award,
  Phone,
  Clock,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/footer/Footer";

/* ── Animaciones ── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

/* ══════════════════════════════════════════════
   HERO — circular claro con ingredientes decorativos
   ══════════════════════════════════════════════ */
const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fafaf9]">
      {/* ── Forma orgánica alargada de fondo ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute right-[-10%] top-[-20%] h-[120%] w-[60%] rounded-[50%] bg-[#ff9f03]/[0.08] md:right-[-5%] md:w-[50%] lg:right-[0%] lg:w-[45%]"
        />
        <div
          className="absolute right-[-5%] top-[-10%] h-[100%] w-[45%] rounded-[50%] bg-[#ff9f03]/[0.05] md:right-[5%] md:w-[35%]"
        />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          {/* Izquierda — texto */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="h-px w-8 bg-[#ff9f03]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#737373]">
                Restaurante Dominicano
              </span>
            </div>

            <h1 className="mb-5 text-[3rem] font-semibold leading-[0.92] tracking-[-0.035em] text-[#171717] md:text-[4rem] lg:text-[4.5rem]">
              Dominican
              <br />
              <span className="text-[#ff9f03]">Food</span>
            </h1>

            <p className="mb-10 max-w-xs text-[0.92rem] leading-[1.7] text-[#525252]">
              Cocina auténtica con ingredientes frescos y sabor de siempre.
            </p>

            <div className="flex items-center gap-5">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#ff9f03] px-6 py-2.5 text-[0.875rem] font-medium text-white transition-all duration-200 hover:bg-[#e88f02]"
              >
                Ver Menú
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contacto"
                className="text-[0.875rem] font-medium text-[#737373] transition-colors duration-200 hover:text-[#ff9f03]"
              >
                Reservar →
              </Link>
            </div>
          </motion.div>

          {/* Derecha — círculo con imagen + ingredientes flotantes */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            {/* Círculo decorativo detrás */}
            <div className="absolute h-[340px] w-[340px] rounded-full border border-[#ff9f03]/10 md:h-[440px] md:w-[440px] lg:h-[490px] lg:w-[490px]" />

            {/* Círculo principal */}
            <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full border-[5px] border-white shadow-[0_2px_40px_rgba(0,0,0,0.06)] md:h-[400px] md:w-[400px] lg:h-[440px] lg:w-[440px]">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Plato principal"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Ingredientes flotantes */}
            {/* Tomate */}
            <motion.div
              className="absolute -right-4 top-8 text-3xl md:-right-6 md:top-12 md:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 20, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              🍅
            </motion.div>

            {/* Hoja / Albahaca */}
            <motion.div
              className="absolute -left-6 top-4 text-2xl md:-left-8 md:top-6 md:text-3xl lg:text-4xl"
              initial={{ opacity: 0, y: 15, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              🌿
            </motion.div>

            {/* Chile */}
            <motion.div
              className="absolute -right-2 bottom-16 text-2xl md:-right-4 md:bottom-20 md:text-3xl lg:text-4xl"
              initial={{ opacity: 0, y: -15, rotate: 15 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              🌶️
            </motion.div>

            {/* Orégano / Hoja */}
            <motion.div
              className="absolute -left-4 bottom-10 text-xl md:-left-6 md:bottom-12 md:text-2xl lg:text-3xl"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              🍃
            </motion.div>

            {/* Ajo */}
            <motion.div
              className="absolute right-4 -top-6 text-xl md:right-6 md:-top-8 md:text-2xl lg:text-3xl"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.4, type: "spring" }}
            >
              🧄
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   INGREDIENTES — estilo pizzanini con iconos
   ════════════════════════════════════════ */
const IngredientsSection = () => {
  const ingredients = [
    { icon: UtensilsCrossed, label: "Carnes selectas", desc: "Cortes frescos del día" },
    { icon: Leaf, label: "Hierbas frescas", desc: "Orégano, cilantro, perejil" },
    { icon: Flame, label: "Tomates", desc: "Maduros y naturales" },
    { icon: Award, label: "Ajo y especias", desc: "Sabor auténtico" },
    { icon: ChefHat, label: "Aceite de oliva", desc: "Primera prensada" },
    { icon: Heart, label: "Quesos", desc: "Artesanales dominicanos" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff9f03]">
            Con ingredientes de calidad
          </span>
          <h2 className="text-[2rem] font-semibold tracking-tight text-[#171717] md:text-[2.25rem]">
            Ingredientes frescos cada día
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-3 md:grid-cols-6 lg:gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {ingredients.map((item) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-center gap-2.5 rounded-[12px] bg-[#fafaf9] px-3 py-6 text-center transition-all duration-200 hover:bg-[#ff9f03]/[0.06]"
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-[#ff9f03]/[0.08] text-[#ff9f03]">
                <item.icon size={22} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[0.78rem] font-semibold text-[#171717]">
                  {item.label}
                </h3>
                <p className="mt-0.5 text-[0.68rem] text-[#a3a3a3]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   ABOUT — grid + texto
   ════════════════════════════════════════ */
const AboutSection = () => {
  return (
    <section className="bg-[#fafaf9] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Images */}
          <motion.div
            className="relative grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-3">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" className="h-44 w-full rounded-[12px] object-cover md:h-56" alt="Interior" />
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80" className="h-28 w-full rounded-[12px] object-cover md:h-36" alt="Plato" />
            </div>
            <div className="space-y-3 pt-8">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80" className="h-28 w-full rounded-[12px] object-cover md:h-36" alt="Chef" />
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" className="h-44 w-full rounded-[12px] object-cover md:h-56" alt="Ambiente" />
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-[#ff9f03] px-4 py-3 text-center text-white backdrop-blur-sm">
              <span className="block text-xl font-semibold">15+</span>
              <span className="text-[10px] font-medium opacity-90">Años</span>
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9f03]">
              Nuestra historia
            </span>
            <h2 className="mb-4 text-[2rem] font-semibold leading-[1.1] tracking-tight text-[#171717] md:text-[2.5rem]">
              Tradición en cada <span className="text-[#ff9f03]">detalle</span>
            </h2>
            <p className="mb-4 text-[0.92rem] leading-relaxed text-[#525252]">
              Desde 2011, Aureon Restaurant ha sido el destino preferido para los amantes de la auténtica cocina dominicana.
            </p>
            <p className="mb-8 text-[0.92rem] leading-relaxed text-[#525252]">
              Recetas de generación en generación con ingredientes frescos de productores locales.
            </p>

            <div className="mb-8 grid grid-cols-2 gap-3">
              {[
                { icon: Leaf, text: "Ingredientes frescos" },
                { icon: ChefHat, text: "Chefs expertos" },
                { icon: Heart, text: "Hecho con amor" },
                { icon: Award, text: "Calidad garantizada" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#ff9f03]/[0.08]">
                    <item.icon size={14} className="text-[#ff9f03]" strokeWidth={1.5} />
                  </div>
                  <span className="text-[0.82rem] font-medium text-[#404040]">{item.text}</span>
                </div>
              ))}
            </div>

            <Link
              href="/nosotros"
              className="group inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-[#525252] transition-colors duration-200 hover:text-[#ff9f03]"
            >
              Conoce más
              <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   MENU PREVIEW — 3 platos populares
   ════════════════════════════════════════ */
const MenuPreviewSection = () => {
  const dishes = [
    {
      name: "La Bandera",
      desc: "Arroz blanco, habichuelas rojas, carne guisada y ensalada fresca.",
      price: "RD$ 450",
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80",
      tag: "Popular",
    },
    {
      name: "Mangú Especial",
      desc: "Mangú cremoso con queso frito, salami y huevos revueltos.",
      price: "RD$ 380",
      img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
      tag: "Desayuno",
    },
    {
      name: "Chivo Guisado",
      desc: "Tierno chivo guisado con especias dominicanas y yuca hervida.",
      price: "RD$ 520",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      tag: "Especial",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-12 flex items-end justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9f03]">
              Menú
            </span>
            <h2 className="text-[2rem] font-semibold tracking-tight text-[#171717] md:text-[2.25rem]">
              Platos populares
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden items-center gap-1.5 text-[0.875rem] font-medium text-[#525252] transition-colors hover:text-[#ff9f03] md:inline-flex"
          >
            Ver todo
            <ArrowRight size={14} />
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {dishes.map((d) => (
            <motion.div
              key={d.name}
              className="group overflow-hidden rounded-[12px] border border-[#e7e5e4] bg-white transition-all duration-300 hover:border-[#ff9f03]/30"
              variants={fadeUp}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 top-3 rounded-[8px] bg-[#ff9f03] px-2.5 py-1 text-[0.7rem] font-medium text-white">
                  {d.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="mb-1.5 flex items-center justify-between">
                  <h3 className="text-[0.95rem] font-semibold text-[#171717]">{d.name}</h3>
                  <span className="text-[0.875rem] font-semibold text-[#ff9f03]">{d.price}</span>
                </div>
                <p className="mb-4 text-[0.8rem] leading-relaxed text-[#737373]">{d.desc}</p>
                <Link
                  href="/menu"
                  className="flex w-full items-center justify-center rounded-[10px] border border-[#e7e5e4] bg-[#fafaf9] py-2.5 text-[0.8rem] font-medium text-[#404040] transition-all duration-200 hover:border-[#ff9f03]/40 hover:text-[#ff9f03]"
                >
                  Ver detalle
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile "ver todo" */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-[#525252] transition-colors hover:text-[#ff9f03]"
          >
            Ver menú completo
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   TESTIMONIOS — carrusel 3 cards
   ════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [current, setCurrent] = React.useState(0);

  const testimonials = [
    { name: "María G.", role: "Cliente frecuente", text: "La mejor comida dominicana que he probado. El servicio es excepcional.", initials: "MG" },
    { name: "Carlos P.", role: "Foodie local", text: "Cada visita es una experiencia nueva. Platos generosos y sabor auténtico.", initials: "CP" },
    { name: "Ana R.", role: "Reseñadora", text: "Desde el mangú hasta el chivo guisado, todo preparado con dedicación.", initials: "AR" },
    { name: "Luis M.", role: "Cliente delivery", text: "Llegó caliente y fresco. La presentación es impecable, se nota el cuidado.", initials: "LM" },
    { name: "Sofía D.", role: "Visitante frecuente", text: "Vengo todos los fines de semana con mi familia. Los niños aman el mangú.", initials: "SD" },
    { name: "Roberto T.", role: "Primera visita", text: "Me recomendaron este lugar y no me decepcionó. Volveré cada semana.", initials: "RT" },
  ];

  const perSlide = 3;
  const totalPages = Math.ceil(testimonials.length / perSlide);

  const next = () => setCurrent((prev) => (prev + 1) % totalPages);
  const goTo = (i: number) => setCurrent(i);

  React.useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="bg-[#f5f5f4] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff9f03]">
            Testimonios
          </span>
          <h2 className="text-[2rem] font-semibold tracking-tight text-[#171717]">
            Lo que dicen nuestros clientes
          </h2>
        </motion.div>

        {/* Carrusel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {[...Array(totalPages)].map((_, page) => (
              <div key={page} className="flex w-full flex-shrink-0 gap-4 px-1">
                {testimonials.slice(page * perSlide, (page + 1) * perSlide).map((t) => (
                  <div key={t.name} className="flex-1 rounded-[12px] border border-[#e7e5e4] bg-white p-5">
                    <Quote size={20} className="mb-3 text-[#ff9f03]/20" />
                    <p className="mb-4 text-[0.82rem] leading-relaxed text-[#525252]">
                      &quot;{t.text}&quot;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff9f03]/[0.08] text-[0.65rem] font-semibold text-[#ff9f03]">
                        {t.initials}
                      </div>
                      <div>
                        <h4 className="text-[0.78rem] font-semibold text-[#171717]">{t.name}</h4>
                        <p className="text-[0.65rem] text-[#a3a3a3]">{t.role}</p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10} className="fill-[#ff9f03] text-[#ff9f03]" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="mt-8 flex justify-center gap-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-[#ff9f03]" : "w-1.5 bg-[#d6d6d6] hover:bg-[#a3a3a3]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   CTA — pide ahora
   ════════════════════════════════════════ */
const CTASection = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          className="rounded-[16px] bg-[#ff9f03] px-8 py-14 text-center md:px-14 md:py-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-3 text-[1.75rem] font-semibold tracking-tight text-[#171717] md:text-[2.25rem]">
            ¿Tienes hambre?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-[0.9rem] text-[#171717]/55">
            Pide tu plato favorito y recíbelo fresco en tu puerta.
            Delivery rápido, sin complicaciones.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#171717] px-7 py-3 text-[0.875rem] font-medium text-white transition-all duration-200 hover:bg-[#2a2a2a]"
            >
              <UtensilsCrossed size={15} />
              Ver Menú
            </Link>
            <Link
              href="/pedido"
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#171717]/15 bg-white/25 px-7 py-3 text-[0.875rem] font-medium text-[#171717] transition-all duration-200 hover:bg-white/40"
            >
              <Truck size={15} />
              Pedir ahora
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   PÁGINA PRINCIPAL
   ════════════════════════════════════════ */
const Inicio = () => {
  return (
    <div className="min-h-screen bg-white text-[#171717] selection:bg-[#ff9f03]/20">
      <HeroSection />
      <IngredientsSection />
      <AboutSection />
      <MenuPreviewSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Inicio;
