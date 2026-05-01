
"use client";
import { FaMapMarkerAlt, FaUserCircle, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import{ useState } from "react";

const Header = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const menuItems = ['Home', 'Menu', 'About us'];

  return (
    <header className="fixed top-0 z-50 w-full bg-white px-4 py-4 shadow-sm sm:px-12 font-sans">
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

export default Header;