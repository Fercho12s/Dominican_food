"use client";

import React from 'react';
import { 
  User, MapPin, Globe, Egg, Box, 
  CandyOff, Facebook, Instagram, Star,
  Droplets, Milk, Wheat
} from 'lucide-react';
import { motion } from 'framer-motion';

const DominicanFoodFullLanding = () => {

  const testimonials = [
    {id:'N.1', name:'Juan Ares', role: 'Sales Manager', text:'La comida estaba deliciosa y el servicio fue excelente.'},
    {id:'N.4', name:'Ana Ramirez', role: 'Product Designer', text:'Buen ambiente y precios justos, volvería sin duda.'},
    {id:'N.9', name:'Clear Mar', role: 'Design Lead', text:'Rápido, limpio y con muy buen sabor.'},
    // Duplicados para que el loop infinito no tenga saltos
    {id:'N.1', name:'Juan Ares', role: 'Sales Manager', text:'La comida estaba deliciosa y el servicio fue excelente.'},
    {id:'N.4', name:'Ana Ramirez', role: 'Product Designer', text:'Buen ambiente y precios justos, volvería sin duda.'},
    {id:'N.9', name:'Clear Mar', role: 'Design Lead', text:'Rápido, limpio y con muy buen sabor.'},
  ];

  return (
    <div className="min-h-screen w-full bg-white font-sans text-[#121f33] selection:bg-orange-200 overflow-x-hidden">
      
      {/* --- HEADER --- */}
      <nav className="relative z-30 flex items-center justify-between px-[6%] py-8">
        <div className="flex items-center gap-[45px]">
          <div className="hidden md:flex items-center gap-2 mr-4">
            <MapPin size={16} className="text-gray-400" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Dominican Center</span>
          </div>
          {['Home', 'Menu', 'About us'].map((item, idx) => (
            <a key={item} href="#" className={`text-[15px] font-bold transition-colors ${idx === 0 ? "text-[#f7a41e] border-b-2 border-[#f7a41e]" : "text-[#121f33]"}`}>
              {item}
            </a>
          ))}
        </div>
        <div className="p-2 border border-gray-200 rounded-full cursor-pointer">
          <User size={24} strokeWidth={2} />
        </div>
      </nav>

      {/* --- HERO SECTION (Sin emojis ni número) --- */}
      <section className="relative min-h-[600px] w-full">
        <div className="relative flex w-full">
          <div className="z-20 flex w-[45%] flex-col justify-center pl-[8%] pt-10">
            <h1 className="mb-6 leading-[0.85] tracking-tighter">
              <span className="block text-[82px] font-black uppercase">Dominican</span>
              <span className="block text-[82px] font-black uppercase">Food</span>
            </h1>
            <button className="mb-8 w-fit rounded-full bg-[#f7a41e] px-12 py-3.5 text-[18px] font-black shadow-xl">
              Restaurant
            </button>
            <p className="mb-12 text-[28px] font-medium italic text-gray-800">Tu comida en tu mesa</p>
            <div className="flex items-center gap-10">
              <button className="rounded-full bg-[#121f33] px-10 py-2.5 text-[14px] font-bold text-white">Cont us</button>
              <div className="flex items-center gap-6 border-l border-gray-200 pl-6">
                <Globe size={20} className="text-gray-500 cursor-pointer hover:text-[#f7a41e]" />
              </div>
            </div>
          </div>

          <div className="relative w-[55%]">
            <div className="absolute right-0 top-0 h-full w-[115%] origin-bottom-left -skew-x-[15deg] bg-[#121f33]"></div>
            <div className="absolute left-[-5%] top-1/2 h-[480px] w-[480px] -translate-y-1/2">
              <div className="relative h-full w-full overflow-hidden rounded-full border-[14px] border-white shadow-2xl">
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000" className="h-full w-full object-cover" alt="Dish" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- INGREDIENTES --- */}
      <section className="py-[80px] bg-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="mb-16 text-[18px] font-black uppercase tracking-[0.4em]">Ingredientes de calidad</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
            {[ 
              {n:'Egg', i:Egg}, {n:'Butter', i:Box}, {n:'Sugar', i:CandyOff},
              {n:'Salt', i:Droplets}, {n:'Milk', i:Milk}, {n:'Wheat', i:Wheat}
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3">
                <div className="p-4 bg-gray-50 rounded-2xl text-gray-600">
                  <item.i size={30} />
                </div>
                <span className="font-bold text-sm text-gray-700">{item.n}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICIOS FOOD --- */}
      <section className="py-20 px-[6%] bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl bg-[#121f33]">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800" className="w-full h-full object-cover opacity-80" alt="Service" />
          </div>
          <div className="p-12 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-5xl font-black mb-6">
              <span className="text-[#f7a41e]">Servicios</span> <span className="text-[#121f33]">Food</span>
            </h2>
            <p className="text-gray-600 text-lg font-medium leading-relaxed">
              Comidas frescas y sabrosas, preparadas con ingredientes de calidad y un toque casero que resalta cada sabor.
            </p>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIOS (CON ANIMACIÓN DE LADO A LADO) --- */}
      <section className="py-24 overflow-hidden bg-white">
        <div className="text-center mb-16 px-6">
          <h2 className="text-4xl font-bold mb-4">Testimonial</h2>
          <p className="text-gray-400 max-w-lg mx-auto">Lo que nuestros clientes dicen sobre nosotros.</p>
        </div>
        
        <div className="relative flex w-full">
          <motion.div 
            className="flex gap-6 px-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              ease: "linear", 
              duration: 25, // Velocidad pausada (más segundos = más lento)
              repeat: Infinity 
            }}
          >
            {testimonials.map((rev, i) => (
              <div key={i} className="min-w-[350px] p-8 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <p className="text-[#121f33] font-medium mb-10 italic">"{rev.text}"</p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#f7a41e] flex items-center justify-center font-bold text-xs">{rev.id}</div>
                    <div>
                      <h4 className="font-bold text-sm">{rev.name}</h4>
                      <p className="text-[10px] text-blue-600 font-bold uppercase">{rev.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-[#f7a41e]">
                    {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#fafafa] py-16 px-[6%] border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="h-32 w-32 rounded-full border-[6px] border-[#f7a41e] bg-white flex flex-col items-center justify-center shadow-lg shrink-0">
             <Box size={24} className="mb-1" />
             <span className="text-[12px] font-black uppercase text-[#f7a41e] text-center leading-none">Dominican<br/><span className="text-[#121f33] text-[9px]">Food</span></span>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="text-3xl font-black text-[#121f33]">Dominican <span className="text-[#f7a41e]">Food</span></h3>
            <p className="text-gray-500 font-bold text-sm">Dirección: Santo Domingo, República Dominicana</p>
            <p className="text-gray-500 font-bold text-sm">Teléfono: (809) 123-4567</p>
          </div>

          <div className="flex gap-4">
            <div className="p-3 bg-black text-white rounded-full hover:bg-[#f7a41e] cursor-pointer transition-colors">
              <Facebook size={20} fill="currentColor" />
            </div>
            <div className="p-3 bg-black text-white rounded-full hover:bg-[#f7a41e] cursor-pointer transition-colors">
              <Instagram size={20} />
            </div>
          </div>
        </div>
        <div className="mt-12 text-center pt-8 border-t border-gray-200">
          <p className="text-[10px] font-black tracking-[0.4em] text-gray-300 uppercase">© 2026 Dominican Food Landing</p>
        </div>
      </footer>
    </div>
  );
};

export default DominicanFoodFullLanding;