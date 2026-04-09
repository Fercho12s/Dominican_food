"use client";

import React, { useState } from 'react';
import { Eye, EyeOff, MapPin, UserCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// --- COMPONENTE HEADER ---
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
          <button className="flex items-center justify-center text-[#121f3d] hover:text-[#f5a623] transition-colors border-none outline-none p-1">
            <UserCircle size={34} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
};

// --- COMPONENTE PRINCIPAL DE LOGIN ---
const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans select-none antialiased">
      <Header />
      
      <div className="flex items-center justify-center p-6 min-h-[calc(100vh-80px)] font-sans">
        {/* Main Card Container */}
        <div className="bg-white rounded-[2.65rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col md:flex-row overflow-hidden w-full max-w-[860px] min-h-[520px] animate-in fade-in zoom-in-95 duration-700">
          
          {/* Lado Izquierdo: Branding */}
          <div className="w-full md:w-[45%] p-[42px] flex flex-col justify-between relative bg-white">
            <div className="flex flex-col leading-[1.1]">
              <span className="font-bold text-[1.15rem] text-[#121f3d] tracking-tight font-sans">Dominican</span>
              <span className="font-bold text-[1rem] text-[#f5a623] mt-[-2px] font-sans">Food</span>
            </div>

            <div className="flex flex-col items-center justify-center flex-grow py-8 group cursor-default">
              <div className="relative transition-transform duration-500 group-hover:scale-[1.03] mb-6">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/1996/1996068.png" 
                  alt="Dominican Food Logo" 
                  className="w-[180px] h-auto object-contain drop-shadow-sm"
                />
              </div>
              
              <div className="text-center">
                <h1 className="text-[#121f3d] text-[34px] font-black tracking-tight mb-2 font-sans">
                  Welcome !
                </h1>
                <div className="h-[2px] w-[64px] bg-[#121f3d] mx-auto rounded-full opacity-20" />
              </div>
            </div>
          </div>

          {/* Lado Derecho: Formulario Azul */}
          <div className="w-full md:w-[55%] bg-[#121f3d] m-[0.8rem] rounded-[2.5rem] p-[40px] lg:p-[52px] flex flex-col justify-center relative text-white shadow-inner font-sans">
            <h2 className="text-white text-[3.2rem] font-bold mb-[40px] tracking-tight leading-none font-sans">
              Log <span className="text-[#f5a623]">In</span>
            </h2>

            <form className="space-y-[20px] font-sans" onSubmit={(e) => e.preventDefault()}>
              {/* Username Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                  <span className="text-[#121f3d]/60 group-focus-within:text-[#f5a623] transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </span>
                </div>
                <input 
                  type="text" 
                  placeholder="UserName"
                  className="w-full bg-[#e2e4e7] h-[48px] pl-12 pr-4 rounded-full text-[#121f3d] placeholder-[#121f3d]/40 focus:outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all font-semibold font-sans"
                />
              </div>

              {/* Password Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                  <span className="text-[#121f3d]/60 group-focus-within:text-[#f5a623] transition-colors">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  </span>
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="password"
                  className="w-full bg-[#e2e4e7] h-[48px] pl-12 pr-12 rounded-full text-[#121f3d] placeholder-[#121f3d]/40 focus:outline-none focus:ring-[3px] focus:ring-[#f5a623]/40 transition-all font-semibold font-sans"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-5 flex items-center text-[#121f3d]/40 hover:text-[#121f3d] transition-colors"
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>

              {/* Helpers */}
              <div className="flex items-center justify-between px-2">
                <label className="flex items-center space-x-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-none bg-[#e2e4e7] text-[#f5a623] focus:ring-0 focus:ring-offset-0 transition-all" />
                  <span className="text-white text-[13px] font-bold opacity-90 group-hover:opacity-100 font-sans">Remember Me</span>
                </label>
                <a href="#" className="text-[#f5a623] text-[13px] font-black hover:underline decoration-2 underline-offset-4 font-sans">
                  Forgot Password?
                </a>
              </div>

              {/* Buttons */}
              <div className="pt-6 space-y-[16px]">
                <button className="w-full bg-white text-[#121f3d] h-[48px] rounded-full font-black text-[16px] hover:bg-[#f5a623] hover:text-white active:scale-[0.97] transition-all shadow-lg shadow-black/20 font-sans">
                  Log in
                </button>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="h-[1px] bg-white/20 flex-grow max-w-[80px]" />
                  <span className="text-white text-[14px] font-bold opacity-60 font-sans italic">Or</span>
                  <div className="h-[1px] bg-white/20 flex-grow max-w-[80px]" />
                </div>

                <button className="w-full bg-[#f5a623] text-[#121f3d] h-[48px] rounded-full font-black text-[16px] hover:brightness-110 active:scale-[0.97] transition-all shadow-lg shadow-[#f5a623]/20 font-sans">
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;