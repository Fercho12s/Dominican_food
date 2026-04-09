"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// --- NAVBAR ---
const Navbar = () => (
  <nav className="relative z-50 flex items-center justify-between px-6 sm:px-12 md:px-20 py-[20px] sm:py-[25px] bg-white border-b-2 border-slate-100/50">
    <div className="flex items-center gap-[20px] sm:gap-[40px] md:gap-[60px]">
      <div className="bg-[#ff7a2d] px-[18px] sm:px-[24px] py-[8px] sm:py-[10px] rounded-tr-[15px] sm:rounded-tr-[20px] rounded-br-[15px] sm:rounded-br-[20px] rounded-bl-[15px] sm:rounded-bl-[20px]">
        <span className="text-[12px] sm:text-[15px] font-black text-white uppercase tracking-tight">Dominican Food</span>
      </div>
      <ul className="hidden sm:flex gap-[25px] md:gap-[40px] font-bold text-[#121b33]">
        <li className="border-b-2 border-[#ff7a2d] cursor-pointer">Inicio</li>
        <li className="text-slate-400 cursor-pointer hover:text-[#121b33]">Menú</li>
        <li className="text-slate-400 cursor-pointer hover:text-[#121b33]">Nosotros</li>
      </ul>
    </div>
  </nav>
);

// --- HERO ---
const Hero = ({ isLoaded }: { isLoaded: boolean }) => (
  <section className="relative flex flex-col md:flex-row min-h-[60vh] sm:min-h-[70vh] w-full items-center overflow-hidden bg-white px-6 sm:px-12 md:px-20 py-10">
    <div className={`flex w-full md:w-[55%] flex-col justify-center z-30 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
      <h1 className="text-[45px] sm:text-[65px] md:text-[90px] font-black italic leading-[0.9] sm:leading-[0.85] text-[#121b33] uppercase">
        Tu <span className="text-[#ff7a2d]">Pedido</span>,<br />En camino..
      </h1>
      <p className="text-[18px] sm:text-[22px] md:text-[28px] italic text-slate-500 mt-4 uppercase font-bold tracking-tighter">A tu casa sin Esperas</p>
      <div className="mt-8 sm:mt-10 flex items-center gap-4 justify-start">
        <img src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png" className="w-10 h-10 sm:w-14 sm:h-14 bg-[#ff7a2d]/10 p-2 rounded-xl sm:rounded-2xl shadow-inner" alt="scooter icon" />
        <span className="text-lg sm:text-2xl font-black italic text-[#121b33]">Servicio Premium</span>
      </div>
    </div>
    <div className="relative w-full md:w-[45%] h-[300px] sm:h-[400px] md:h-[450px] mt-12 md:mt-0 flex justify-center items-center">
      <div className="absolute inset-0 bg-[#121b33] z-10 hidden md:block" style={{ clipPath: 'ellipse(100% 100% at 100% 50%)' }} />
      <div className="absolute right-0 sm:right-[5%] md:right-[-10%] top-1/2 -translate-y-1/2 w-[260px] sm:w-[350px] md:w-[450px] h-[260px] sm:h-[350px] md:h-[450px] bg-[#ff7a2d] rounded-full z-15 shadow-2xl" />
      <div className={`absolute bottom-1/2 right-0 sm:right-[10%] md:right-[-5%] translate-y-1/2 z-20 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-95'}`}>
        <img 
          src="https://www.cocinadominicana.com/wp-content/uploads/2007/04/plato-dia-republica-dominicana-1.jpg" 
          alt="Plato Dominicano" 
          className="h-[220px] sm:h-[320px] md:h-[400px] w-[220px] sm:w-[320px] md:w-[400px] rounded-full object-cover shadow-2xl border-[8px] sm:border-[12px] md:border-[15px] border-white select-none" 
        />
      </div>
    </div>
  </section>
);

// --- FORMAL TRACKING (STEPPER) ---
const FormalTracking = () => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s >= 4 ? 1 : s + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { id: 1, label: "Recibido", desc: "Pedido confirmado" },
    { id: 2, label: "Cocina", desc: "En preparación" },
    { id: 3, label: "Reparto", desc: "Mensajero en ruta" },
    { id: 4, label: "Entregado", desc: "¡Disfruta tu comida!" },
  ];

  return (
    <div className="relative py-16 sm:py-24 bg-slate-50/50">
      <div className="max-w-[1050px] mx-auto px-6 sm:px-12 md:px-20">
        <div className="flex flex-col gap-2 mb-16 border-l-4 border-[#ff7a2d] pl-6">
          <h2 className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-slate-400 font-black">Estado del Servicio</h2>
          <p className="text-2xl sm:text-4xl font-light text-[#121b33]">Seguimiento <span className="font-bold text-[#ff7a2d]">Premium</span></p>
        </div>

        <div className="relative flex justify-between items-center py-4">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-200 -translate-y-1/2 z-0" />
          <div 
            className="absolute top-1/2 left-0 h-[2px] bg-[#ff7a2d] transition-all duration-1000 ease-in-out -translate-y-1/2 z-0" 
            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((s) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500 bg-white
                ${step >= s.id ? 'border-[#ff7a2d] text-[#ff7a2d] shadow-lg shadow-[#ff7a2d]/20 scale-110' : 'border-slate-200 text-slate-300'}`}>
                {step > s.id ? (
                  <svg className="w-5 h-5 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-xs sm:text-lg font-black">{s.id}</span>
                )}
              </div>
              <div className="absolute top-14 sm:top-18 flex flex-col items-center w-24 sm:w-32 text-center">
                <span className={`text-[9px] sm:text-[11px] uppercase tracking-widest font-black ${step >= s.id ? 'text-[#121b33]' : 'text-slate-300'}`}>
                  {s.label}
                </span>
                <span className={`hidden sm:block text-[9px] mt-1 font-medium leading-tight ${step === s.id ? 'text-slate-500' : 'text-transparent'}`}>
                  {s.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- CARRITO ---
const Cart = () => {
  const products = [
    { name: "Mofongo Power", id: "ID-990A", price: "18.50", qty: 1, img: "https://www.cocinadominicana.com/wp-content/uploads/2006/05/mofongo-1.jpg", tags: ["Popular"] },
    { name: "Yaroa Mix", id: "ID-112B", price: "12.00", qty: 2, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400", tags: ["Especial"] },
    { name: "Chimi Clásico", id: "ID-443C", price: "9.50", qty: 1, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400", tags: ["Clásico"] }
  ];

  return (
    <div className="max-w-[1050px] mx-auto px-6 sm:px-12 md:px-20 pb-40 sm:pb-48 mt-24">
      <div className="flex flex-col mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-1 w-8 bg-[#ff7a2d] rounded-full" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Detalle del Pedido</span>
        </div>
        <h2 className="text-[32px] sm:text-[45px] font-black italic text-[#121b33] uppercase leading-none tracking-tighter">
          Tu <span className="text-[#ff7a2d]">Carrito</span>
        </h2>
      </div>

      <div className="flex flex-col gap-6">
        {products.map((p, i) => (
          <motion.div 
            key={p.id} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative flex items-center justify-between bg-white border border-slate-100 rounded-[24px] p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(18,27,51,0.08)] transition-all duration-500"
          >
            <div className="flex items-center gap-5 sm:gap-10">
              <div className="h-20 w-20 sm:h-28 sm:w-28 flex-shrink-0 overflow-hidden rounded-[20px] bg-slate-100">
                <img src={p.img} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" alt={p.name} />
              </div>
              <div className="flex flex-col">
                <div className="flex gap-2 mb-1">
                  {p.tags.map(tag => (
                    <span key={tag} className="text-[8px] font-bold uppercase tracking-widest text-[#ff7a2d] bg-[#ff7a2d]/5 px-2 py-0.5 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-[#121b33] font-black italic text-lg sm:text-2xl uppercase tracking-tight">{p.name}</h3>
                <p className="text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase mt-1">Ref: {p.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 sm:gap-12">
              <div className="flex flex-col items-center">
                <span className="text-[9px] font-black text-slate-300 uppercase mb-2 tracking-widest">Cant.</span>
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 text-[#121b33] font-black text-lg">
                  {p.qty}
                </div>
              </div>
              <div className="text-right">
                <span className="block text-[9px] font-black text-slate-300 uppercase mb-1 tracking-widest">Subtotal</span>
                <p className="text-[#121b33] font-black italic text-xl sm:text-3xl tracking-tighter">${p.price}</p>
              </div>
            </div>
            
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-1/2 bg-[#ff7a2d] rounded-r-full transition-all duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function OrderTrackingApp() {
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => setIsLoaded(true), []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#121b33] overflow-x-hidden selection:bg-[#ff7a2d]/20">
      <Navbar />
      <Hero isLoaded={isLoaded} />
      <FormalTracking />
      <Cart />
      
      <div className="fixed bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-[500px] z-50">
        <div className="bg-[#121b33]/90 backdrop-blur-2xl border border-white/10 p-2 sm:p-3 rounded-full flex items-center shadow-2xl">
          <div className="flex-1 text-center font-black uppercase tracking-[3px] sm:tracking-[6px] text-[10px] sm:text-[12px] text-white/70">Confirmar Pedido</div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 sm:w-16 sm:h-16 bg-[#ff7a2d] rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer"
          >
            <span className="text-xl sm:text-3xl">→</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}