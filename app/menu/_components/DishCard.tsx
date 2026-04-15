"use client";

import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "@/types/menu";

interface DishCardProps {
  dish: Dish;
  isActive?: boolean;
  onAdd: (dish: Dish) => void;
  onClick: (dish: Dish) => void;
  index?: number;
}

const DishCard = ({ dish, isActive = false, onAdd, onClick, index = 0 }: DishCardProps) => {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(48px)",
        transition: `opacity 0.55s ease, transform 0.55s ease`,
        transitionDelay: `${index * 0.08}s`,
      }}
      className="flex flex-col items-center cursor-pointer group"
      onClick={() => onClick(dish)}
    >
      {/* Imagen en el flujo — sobresale hacia abajo sobre la tarjeta */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dish.image}
        alt={dish.name}
        className="w-44 h-44 rounded-full object-cover shadow-xl relative z-10 -mb-20 shrink-0"
        loading="lazy"
        width={176}
        height={176}
      />

      {/* Tarjeta */}
      <div
        className={`w-full rounded-2xl px-5 pb-6 pt-24 transition-all ${
          isActive
            ? "bg-primary text-primary-foreground shadow-lg"
            : "bg-card border border-border group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:border-primary"
        }`}
      >
        <h3 className="font-bold text-lg mb-2 line-clamp-2 text-center leading-snug min-h-[3.5rem] flex items-center justify-center">
          {dish.name}
        </h3>

        <p className={`text-xs mb-5 text-center transition-colors line-clamp-2 leading-relaxed ${
          isActive
            ? "text-primary-foreground/80"
            : "text-muted-foreground group-hover:text-primary-foreground/80"
        }`}>
          {dish.description || "Plato del día"}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">${dish.price.toFixed(2)}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onAdd(dish); }}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isActive
                ? "bg-primary-foreground text-primary"
                : "bg-primary text-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary"
            }`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
