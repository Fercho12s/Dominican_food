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
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/footer/Footer";

/* ── Animaciones ── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

/* ══════════════════════════════════════════════
   HERO — premium limpio
   ══════════════════════════════════════════════ */
const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#FAFAF8]">
      {/* Grid decorativo sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #171717 0.5px, transparent 0.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1200px] items-center px-5 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="h-px w-8 bg-[#ff9f03]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78716C]">
                Restaurante Dominicano
              </span>
            </div>

            <h1 className="mb-5 text-[2.75rem] font-semibold leading-[0.9] tracking-[-0.04em] text-[#171717] sm:text-[3.5rem] lg:text-[4.25rem]">
              Dominican
              <br />
              <span className="text-[#ff9f03]">Food</span>
            </h1>

            <p className="mb-9 max-w-sm text-[0.9rem] leading-[1.75] text-[#57534E]">
              Cocina auténtica con ingredientes frescos del día.
              Sabor real, sin complicaciones.
            </p>

            <div className="flex items-center gap-5">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 rounded-[11px] bg-[#ff9f03] px-6 py-2.5 text-[0.85rem] font-medium text-white transition-all duration-200 hover:bg-[#f09002]"
              >
                Ver Menú
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/contacto"
                className="text-[0.85rem] font-medium text-[#78716C] transition-colors duration-200 hover:text-[#ff9f03]"
              >
                Reservar →
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 flex items-center gap-7">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-[#ff9f03] text-[#ff9f03]" />
                ))}
                <span className="ml-1.5 text-sm font-semibold text-[#171717]">
                  4.9
                </span>
              </div>
              <div className="h-7 w-px bg-[#E7E5E4]" />
              <div>
                <span className="text-base font-semibold text-[#171717]">
                  50+
                </span>
                <span className="ml-1.5 text-[0.7rem] text-[#A8A29E]">
                  Platos
                </span>
              </div>
              <div className="h-7 w-px bg-[#E7E5E4]" />
              <div>
                <span className="text-base font-semibold text-[#171717]">
                  15
                </span>
                <span className="ml-1.5 text-[0.7rem] text-[#A8A29E]">
                  Años
                </span>
              </div>
            </div>
          </motion.div>

          {/* Imagen con forma decorativa */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {/* Forma decorativa primaria - capa trasera */}
            <div
              className="absolute h-[360px] w-[360px] bg-[#ff9f03]/[0.08] sm:h-[420px] sm:w-[420px] lg:h-[480px] lg:w-[480px]"
              style={{
                borderRadius: "42% 58% 70% 30% / 45% 45% 55% 55%",
              }}
            />
            {/* Forma decorativa primaria - capa media */}
            <div
              className="absolute h-[320px] w-[320px] bg-[#ff9f03]/[0.12] sm:h-[380px] sm:w-[380px] lg:h-[440px] lg:w-[440px]"
              style={{
                borderRadius: "58% 42% 30% 70% / 55% 45% 55% 45%",
              }}
            />

            <div className="relative h-[260px] w-[260px] overflow-hidden sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]"
              style={{
                borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                alt="Plato principal"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   INGREDIENTES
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
    <section className="border-t border-[#F0EFED] bg-white py-[80px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff9f03]">
            Ingredientes frescos cada día
          </span>
          <h2 className="text-[1.75rem] font-semibold tracking-tight text-[#171717] sm:text-[2rem]">
            Con ingredientes de calidad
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
              className="group flex flex-col items-center gap-2.5 rounded-[12px] bg-[#FAFAF8] px-3 py-6 text-center transition-all duration-200 hover:bg-[#ff9f03]/[0.05]"
              variants={fadeUp}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#ff9f03]/[0.07] text-[#ff9f03] transition-all duration-200 group-hover:bg-[#ff9f03]/[0.12]">
                <item.icon size={20} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[0.75rem] font-semibold text-[#171717]">
                  {item.label}
                </h3>
                <p className="mt-0.5 text-[0.65rem] text-[#A8A29E]">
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
   ABOUT
   ════════════════════════════════════════ */
const AboutSection = () => {
  return (
    <section className="bg-[#FAFAF8] py-[80px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Images */}
          <motion.div
            className="relative grid grid-cols-2 gap-3"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-3">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80"
                alt="Interior"
                className="h-40 w-full rounded-[12px] object-cover sm:h-52"
              />
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80"
                alt="Plato"
                className="h-24 w-full rounded-[12px] object-cover sm:h-32"
              />
            </div>
            <div className="space-y-3 pt-6">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=500&q=80"
                alt="Chef"
                className="h-24 w-full rounded-[12px] object-cover sm:h-32"
              />
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80"
                alt="Ambiente"
                className="h-40 w-full rounded-[12px] object-cover sm:h-52"
              />
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[10px] bg-[#ff9f03] px-4 py-3 text-center text-white">
              <span className="block text-xl font-semibold">15+</span>
              <span className="text-[10px] font-medium opacity-80">Años</span>
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff9f03]">
              Nuestra historia
            </span>
            <h2 className="mb-4 text-[1.75rem] font-semibold leading-[1.05] tracking-tight text-[#171717] sm:text-[2rem]">
              Tradición en cada{" "}
              <span className="text-[#ff9f03]">detalle</span>
            </h2>
            <p className="mb-3 text-[0.88rem] leading-[1.7] text-[#57534E]">
              Desde 2011, Aureon Restaurant ha sido el destino preferido para
              los amantes de la auténtica cocina dominicana.
            </p>
            <p className="mb-8 text-[0.88rem] leading-[1.7] text-[#57534E]">
              Recetas de generación en generación con ingredientes frescos de
              productores locales.
            </p>

            <div className="mb-8 grid grid-cols-2 gap-3">
              {[
                { icon: Leaf, text: "Ingredientes frescos" },
                { icon: ChefHat, text: "Chefs expertos" },
                { icon: Heart, text: "Hecho con amor" },
                { icon: Award, text: "Calidad garantizada" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#ff9f03]/[0.07]">
                    <item.icon
                      size={14}
                      className="text-[#ff9f03]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="text-[0.8rem] font-medium text-[#404040]">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/nosotros"
              className="group inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-[#78716C] transition-colors duration-200 hover:text-[#ff9f03]"
            >
              Conoce más
              <ArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   MENU PREVIEW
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
    <section className="border-t border-[#F0EFED] bg-white py-[80px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          className="mb-12 flex items-end justify-between"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff9f03]">
              Menú
            </span>
            <h2 className="text-[1.75rem] font-semibold tracking-tight text-[#171717] sm:text-[2rem]">
              Platos populares
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden items-center gap-1.5 text-[0.85rem] font-medium text-[#78716C] transition-colors hover:text-[#ff9f03] md:inline-flex"
          >
            Ver todo
            <ArrowRight size={13} />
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
              className="group overflow-hidden rounded-[12px] border border-[#F0EFED] bg-[#FAFAF8] transition-all duration-300 hover:border-[#ff9f03]/20"
              variants={fadeUp}
              whileHover={{ y: -4 }}
            >
              <div className="relative h-48 overflow-hidden">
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
                  <h3 className="text-[0.9rem] font-semibold text-[#171717]">
                    {d.name}
                  </h3>
                  <span className="text-[0.82rem] font-semibold text-[#ff9f03]">
                    {d.price}
                  </span>
                </div>
                <p className="mb-4 text-[0.78rem] leading-relaxed text-[#78716C]">
                  {d.desc}
                </p>
                <Link
                  href="/menu"
                  className="flex w-full items-center justify-center rounded-[10px] border border-[#E7E5E4] bg-white py-2.5 text-[0.78rem] font-medium text-[#404040] transition-all duration-200 hover:border-[#ff9f03]/30 hover:text-[#ff9f03]"
                >
                  Ver detalle
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-[#78716C] transition-colors hover:text-[#ff9f03]"
          >
            Ver menú completo
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   TESTIMONIOS — carrusel 3 cards elegante
   ════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [current, setCurrent] = React.useState(0);

  const testimonials = [
    { name: "María G.", role: "Cliente frecuente", text: "La mejor comida dominicana que he probado. El servicio es excepcional y el ambiente te hace sentir como en casa.", initials: "MG" },
    { name: "Carlos P.", role: "Foodie local", text: "Cada visita es una experiencia nueva. Platos generosos, presentación impecable y un sabor que te transporta.", initials: "CP" },
    { name: "Ana R.", role: "Reseñadora gastronómica", text: "Desde el mangú hasta el chivo guisado, todo preparado con dedicación artesanal y amor por la tradición.", initials: "AR" },
    { name: "Luis M.", role: "Cliente delivery", text: "Llegó caliente, fresco y perfectamente empacado. Se nota el cuidado en cada detalle del empaque.", initials: "LM" },
    { name: "Sofía D.", role: "Visitante frecuente", text: "Vengo todos los fines de semana con mi familia. Los niños aman el mangú y los adultos la sancocho.", initials: "SD" },
    { name: "Roberto T.", role: "Primera visita", text: "Me recomendaron este lugar y superó todas mis expectativas. Definitivamente vuelvo cada semana.", initials: "RT" },
  ];

  const perSlide = 3;
  const totalPages = 2;

  const next = () => setCurrent((prev) => (prev + 1) % totalPages);
  const goTo = (i: number) => setCurrent(i);

  React.useEffect(() => {
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-[#F5F5F0] py-[100px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ff9f03]">
            Testimonios
          </span>
          <h2 className="text-[1.75rem] font-semibold tracking-tight text-[#171717] sm:text-[2rem]">
            Lo que dicen nuestros clientes
          </h2>
          <div className="mt-3 mx-auto w-12 h-[2px] rounded-full bg-[#ff9f03]" />
        </motion.div>

        {/* Carrusel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${current * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {[...Array(totalPages)].map((_, page) => (
              <div
                key={page}
                className="flex w-full flex-shrink-0 gap-5 px-0.5"
              >
                {testimonials
                  .slice(page * perSlide, (page + 1) * perSlide)
                  .map((t) => (
                    <motion.div
                      key={t.name}
                      whileHover={{ y: -4 }}
                      className="flex-1 group relative overflow-hidden rounded-[16px] border border-[#E7E5E4]/60 bg-white p-7 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-[#ff9f03]/20"
                    >
                      {/* Gradiente decorativo superior */}
                      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#ff9f03]/0 via-[#ff9f03]/40 to-[#ff9f03]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      {/* Quote grande decorativo */}
                      <Quote size={48} className="absolute -right-2 -top-2 text-[#ff9f03]/[0.04] rotate-12" />

                      {/* Estrellas */}
                      <div className="mb-5 flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className="fill-[#ff9f03] text-[#ff9f03]"
                          />
                        ))}
                      </div>

                      {/* Texto */}
                      <p className="mb-8 text-[0.85rem] leading-[1.8] text-[#57534E]">
                        &quot;{t.text}&quot;
                      </p>

                      {/* Perfil */}
                      <div className="flex items-center gap-3 border-t border-[#F0EFED] pt-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#ff9f03]/15 to-[#ff9f03]/5 text-[0.7rem] font-bold text-[#ff9f03] ring-2 ring-[#ff9f03]/10">
                          {t.initials}
                        </div>
                        <div>
                          <h4 className="text-[0.8rem] font-semibold text-[#171717]">
                            {t.name}
                          </h4>
                          <p className="text-[0.68rem] font-medium text-[#A8A29E]">
                            {t.role}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="mt-10 flex justify-center gap-2.5">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Ir a testimonio ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? "h-1.5 w-7 bg-[#ff9f03]"
                  : "h-1.5 w-1.5 bg-[#D6D6D6] hover:bg-[#A8A29E]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ════════════════════════════════════════
   CTA
   ════════════════════════════════════════ */
const CTASection = () => {
  return (
    <section className="bg-white py-[80px]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <motion.div
          className="overflow-hidden rounded-[14px] bg-[#171717] px-8 py-14 text-center md:px-14 md:py-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-3 text-[1.75rem] font-semibold tracking-tight text-white sm:text-[2rem]">
            ¿Tienes hambre?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-[0.88rem] text-white/45">
            Pide tu plato favorito y recíbelo fresco en tu puerta.
            Delivery rápido, sin complicaciones.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#ff9f03] px-6 py-2.5 text-[0.85rem] font-medium text-white transition-all duration-200 hover:bg-[#f09002]"
            >
              <UtensilsCrossed size={14} />
              Ver Menú
            </Link>
            <Link
              href="/pedido"
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/12 bg-white/[0.06] px-6 py-2.5 text-[0.85rem] font-medium text-white/70 backdrop-blur-sm transition-all duration-200 hover:bg-white/[0.1] hover:text-white"
            >
              <Truck size={14} />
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
    <div className="min-h-screen bg-[#FAFAF8] text-[#171717] selection:bg-[#ff9f03]/20 selection:text-[#171717]">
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
