"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaWhatsapp, 
  FaEye, 
  FaHandsHelping, 
  FaHeart,
  FaMapMarkerAlt,
  FaUserCircle
} from 'react-icons/fa';

// --- HEADER ---
const Header = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const menuItems = ['Home', 'Menu', 'About us'];

  return (
    <header className="sticky top-0 z-[100] w-full bg-white px-4 py-4 shadow-sm sm:px-12 font-sans">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-400">
            <FaMapMarkerAlt size={14} />
          </div>
          <span className="text-[14px] font-black tracking-widest text-[#1e293b] uppercase">
            Dominican Center
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`relative text-[15px] font-bold transition-colors ${
                activeTab === item ? 'text-[#F7A607]' : 'text-[#0F172A]'
              }`}
            >
              {item}
              {activeTab === item && (
                <motion.div 
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#F7A607]" 
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center">
          <button className="flex items-center justify-center text-[#0F172A] hover:text-[#F7A607] transition-colors">
            <FaUserCircle size={32} />
          </button>
        </div>
      </div>
    </header>
  );
};

// --- SOBRE NOSOTROS (Sin descripción, solo título y botón) ---
const SectionSobreNosotros = () => (
  <section className="relative w-full overflow-hidden bg-white font-sans">
    <div className="relative flex min-h-[420px] sm:min-h-[480px] w-full flex-col sm:flex-row">
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 flex w-full flex-col justify-center bg-[#F7A607] px-6 py-12 sm:w-[55%] sm:pl-[60px] md:pl-[120px]"
      >
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-multiply">
          <img src="https://www.transparenttextures.com/patterns/az-subtle.png" alt="" className="h-full w-full object-cover" />
        </div>
        
        <div className="relative z-10 text-center sm:text-left">
          <h2 className="flex flex-col leading-[0.85] tracking-tighter uppercase mb-10">
            <span className="text-[42px] sm:text-[56px] md:text-[64px] lg:text-[80px] font-extrabold text-[#0F172A]">Sobre</span>
            <span className="text-[42px] sm:text-[56px] md:text-[64px] lg:text-[80px] font-extrabold text-white">Nosotros</span>
          </h2>

          <button className="group mx-auto sm:mx-0 flex w-fit items-center gap-3 rounded-full bg-[#0F172A] px-10 py-4 text-sm sm:text-base font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-lg">
            Ver más
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F7A607] text-[#0F172A] transition-transform group-hover:translate-x-1 font-black text-xs">
              {">"}
            </span>
          </button>
        </div>
      </motion.div>

      <div className="relative flex w-full items-center justify-center bg-white py-12 sm:py-0 sm:w-[45%]">
        <div className="absolute left-[-1px] top-0 hidden h-full w-[100px] bg-[#F7A607] sm:block" style={{ clipPath: 'ellipse(100% 100% at 0% 50%)' }} />
        <motion.img 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800" 
          className="relative z-20 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] rounded-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:absolute sm:left-[-60px] border-[10px] border-white" 
        />
      </div>
    </div>
  </section>
);

// --- VALORES (Diseño Premium Animado) ---
const SectionValores = () => {
  const items = [
    { title: 'Misión', desc: 'Brindar comida de calidad y buen servicio con el sazón de nuestra tierra.', icon: <FaEye /> },
    { title: 'Visión', desc: 'Ser el restaurante dominicano más reconocido y querido por la comunidad.', icon: <FaHandsHelping /> },
    { title: 'Valores', desc: 'Calidad, respeto, compromiso y pasión por la gastronomía.', icon: <FaHeart /> }
  ];

  return (
    <section className="w-full bg-[#F8FAFC] py-20 px-4 font-sans">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-16 flex flex-col items-center text-center">
          <h2 className="text-[32px] sm:text-[48px] font-black text-[#0F172A] uppercase tracking-tight">
            Nuestros <span className="text-[#F7A607]">Valores</span>
          </h2>
          <div className="mt-2 h-1.5 w-24 rounded-full bg-[#F7A607]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center rounded-[40px] bg-white p-10 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F7A607]/10 text-[36px] text-[#F7A607] group-hover:bg-[#F7A607] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="mb-4 text-2xl font-extrabold text-[#0F172A]">{item.title}</h3>
              <p className="text-center text-base font-medium text-slate-500 leading-relaxed italic">
                "{item.desc}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- UBICACIÓN ---
const SectionUbicacion = () => (
  <section className="w-full bg-white pb-16 font-sans">
    <div className="flex items-center justify-center py-10 gap-3">
      <div className="h-1 w-8 rounded-full bg-[#F7A607]" />
      <h2 className="text-[28px] font-bold text-[#0F172A] uppercase tracking-wider">Ubicación</h2>
      <div className="h-1 w-8 rounded-full bg-[#F7A607]" />
    </div>
    <div className="bg-[#111827] px-4 py-12 sm:px-[5%]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-[1200px] overflow-hidden rounded-[40px] aspect-video shadow-2xl"
      >
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121058.91746241851!2d-69.9654515!3d18.4812328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf89f1107ea5ab%3A0xd6c587423515767!2sSanto%20Domingo!5e0!3m2!1ses!2sdo!4v1710000000000!5m2!1ses!2sdo" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          className="grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
        />
      </motion.div>
    </div>
  </section>
);

// --- FOOTER ---
const SectionFooter = () => (
  <footer className="relative w-full overflow-hidden bg-white pt-10 sm:pt-0 font-sans border-t border-slate-50">
    <div className="relative min-h-[140px] w-full flex items-center">
      <div className="absolute left-0 top-0 h-full w-[280px] bg-[#0F172A] hidden sm:block" style={{ clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0% 100%)' }} />
      <div className="absolute left-[210px] top-0 h-full w-[90px] bg-[#F7A607] hidden sm:block" style={{ clipPath: 'ellipse(50% 100% at 50% 0%)' }} />
      
      <div className="relative z-20 mx-auto flex flex-col sm:flex-row w-full max-w-[1200px] items-center px-6 gap-6 sm:gap-0">
        <div className="sm:absolute sm:left-[80px] sm:top-[-25px]">
          <div className="flex h-[130px] w-[130px] items-center justify-center rounded-full border-[6px] border-[#F7A607] bg-white shadow-xl">
            <img src="https://cdn-icons-png.flaticon.com/512/1996/1996068.png" className="w-[60%] object-contain" alt="Logo" />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <h3 className="text-[28px] font-black text-[#0F172A] tracking-tighter uppercase leading-none">
            Dominican <span className="text-[#F7A607]">Food</span>
          </h3>
          <div className="mt-3 text-[13px] font-bold text-slate-500 uppercase tracking-widest">
            Santo Domingo • (809) 123-4567
          </div>
        </div>

        <div className="flex gap-4">
          {[FaFacebookF, FaInstagram, FaWhatsapp].map((Icon, i) => (
            <button key={i} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] text-white hover:bg-[#F7A607] transition-all hover:scale-110">
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default function Personas() {
  return (
    <main className="w-full bg-white antialiased overflow-x-hidden font-sans">
      <Header />
      <SectionSobreNosotros />
      <SectionValores />
      <SectionUbicacion />
      <SectionFooter />
    </main>
  );
}