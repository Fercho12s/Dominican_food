"use client";

import React, { useState } from 'react';
import { Eye, ShieldCheck, MapPin, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';
//---- hola---
// --- COMPONENTE HEADER ---
// Se eliminó el borde del botón de usuario y se forzó font-sans
const Header = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const menuItems = ['Home', 'Menu', 'About us'];

  return (
    <header className="sticky top-0 z-[100] w-full bg-white px-4 py-4 shadow-sm sm:px-12 font-sans">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between font-sans">
        {/* Logo Izquierda */}
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-400">
            <MapPin size={14} />
          </div>
          <span className="text-[14px] font-black tracking-widest text-[#121f3d] uppercase font-sans">
            Dominican Center
          </span>
        </div>

        {/* Navegación Centro */}
        <nav className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`relative text-[15px] font-bold transition-colors font-sans ${
                activeTab === item ? 'text-[#f5a623]' : 'text-[#121f3d]'
              }`}
            >
              {item}
              {activeTab === item && (
                <motion.div 
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#f5a623]" 
                />
              )}
            </button>
          ))}
        </nav>

        {/* Perfil Derecha (Sin Borde) */}
        <div className="flex items-center">
          <button className="flex items-center justify-center text-[#121f3d] hover:text-[#f5a623] transition-colors border-none outline-none">
            <UserCircle size={34} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
};

// --- COMPONENTE PRINCIPAL DE REGISTRO ---
const RegistroPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans select-none antialiased">
      <Header />
      
      <div className="flex items-center justify-center p-6 min-h-[calc(100vh-80px)] font-sans">
        {/* Main Container */}
        <div className="bg-white w-full max-w-[940px] min-h-[590px] rounded-[2.65rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex overflow-hidden animate-in fade-in zoom-in-95 duration-700 font-sans">
          
          {/* Lado Izquierdo: Branding */}
          <div className="w-[44%] hidden md:flex flex-col items-center justify-between py-[3.4rem] px-[2.8rem]">
            <div className="w-full flex flex-col items-start leading-[1.1]">
              <span className="font-bold text-[1.15rem] text-[#121f3d] tracking-tight font-sans">Dominican</span>
              <span className="font-bold text-[1rem] text-[#f5a623] mt-[-2px] font-sans">Food</span>
            </div>

            <div className="flex flex-col items-center group cursor-default">
              <div className="relative transition-transform duration-500 group-hover:scale-[1.03]">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/1996/1996068.png" 
                  alt="Dominican Food Logo" 
                  className="w-[180px] h-auto object-contain drop-shadow-sm"
                />
              </div>
              <div className="mt-[1.3rem] flex flex-col items-center text-center font-sans">
                <h1 className="text-[#f5a623] text-[3.2rem] font-black tracking-[-0.03em] leading-[0.85] font-sans">
                  Dominican
                </h1>
                <span className="text-[#121f3d] text-[0.8rem] tracking-[0.45em] font-bold mt-2 uppercase font-sans">
                  Food
                </span>
              </div>
            </div>

            <div className="w-full flex flex-col items-center">
              <h2 className="text-[#121f3d] text-[1.95rem] font-bold tracking-tight font-sans">Welcome !</h2>
              <div className="w-[78px] h-[1.8px] bg-[#e5e7eb] mt-[0.6rem]"></div>
            </div>
          </div>

          {/* Lado Derecho: Formulario Azul */}
          <div className="w-full md:w-[56%] bg-[#121f3d] m-[0.8rem] rounded-[2.9rem] flex flex-col px-[2.5rem] lg:px-[4.2rem] py-[3.8rem] text-white shadow-inner font-sans">
            <h2 className="text-[3rem] font-bold mb-[2.4rem] tracking-tight leading-none font-sans">
              Sign <span className="text-[#f5a623]">up</span>
            </h2>

            <form className="flex flex-col gap-[1.45rem] font-sans" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-[0.5rem]">
                <label className="text-[0.92rem] font-medium ml-[0.8rem] opacity-95 font-sans">Full Name</label>
                <input 
                  type="text"
                  className="bg-[#e2e4e7] h-[46px] rounded-[1.2rem] px-6 text-[#121f3d] font-semibold outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all duration-300 font-sans"
                />
              </div>

              <div className="flex flex-col gap-[0.5rem]">
                <label className="text-[0.92rem] font-medium ml-[0.8rem] opacity-95 font-sans">Email Address</label>
                <input 
                  type="email"
                  className="bg-[#e2e4e7] h-[46px] rounded-[1.2rem] px-6 text-[#121f3d] font-semibold outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all duration-300 font-sans"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.95rem]">
                <div className="flex flex-col gap-[0.5rem]">
                  <label className="text-[0.85rem] font-medium text-center opacity-90 font-sans">Password</label>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-[#121f3d]/60 w-[1.1rem] h-[1.1rem]" />
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="........"
                      className="w-full bg-[#e2e4e7] h-[46px] rounded-[1.2rem] pl-11 pr-10 text-[#121f3d] outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all duration-300 text-lg font-sans"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#121f3d]/40 hover:text-[#121f3d] transition-colors"
                    >
                      <Eye className="w-[1.1rem] h-[1.1rem]" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col gap-[0.5rem]">
                  <label className="text-[0.85rem] font-medium text-center opacity-90 font-sans">Confirm Password</label>
                  <div className="relative">
                    <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-[#121f3d]/60 w-[1.1rem] h-[1.1rem]" />
                    <input 
                      type="password"
                      placeholder="........"
                      className="w-full bg-[#e2e4e7] h-[46px] rounded-[1.2rem] pl-11 pr-10 text-[#121f3d] outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all duration-300 text-lg font-sans"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-[1.6rem] flex flex-col items-center gap-[1.1rem]">
                <button className="w-full sm:w-[72%] bg-white text-[#121f3d] font-black py-[0.75rem] rounded-[1.25rem] text-[1rem] hover:bg-[#f5a623] hover:text-white transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.2)] active:scale-95 font-sans">
                  Create Account
                </button>
                
                <div className="w-full flex items-center justify-center gap-4">
                  <div className="h-[1px] bg-white/20 flex-grow max-w-[90px]"></div>
                  <span className="text-[0.8rem] font-medium opacity-60 italic tracking-widest font-sans">Or</span>
                  <div className="h-[1px] bg-white/20 flex-grow max-w-[90px]"></div>
                </div>

                <button className="w-full sm:w-[72%] bg-[#f5a623] text-[#121f3d] font-black py-[0.75rem] rounded-[1.25rem] text-[1rem] hover:brightness-110 transition-all duration-300 active:scale-95 font-sans shadow-md">
                  Log in
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistroPage;