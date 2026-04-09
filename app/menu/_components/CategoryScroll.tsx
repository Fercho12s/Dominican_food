"use client";

import { Beef, Pizza, UtensilsCrossed, Sandwich, Fish, Salad, CakeSlice, Gift } from "lucide-react";

const categories = [
  { name: "Carnes",   icon: Beef },
  { name: "Pizza",    icon: Pizza },
  { name: "Pollo",    icon: UtensilsCrossed },
  { name: "Sandwich", icon: Sandwich },
  { name: "Pescado",  icon: Fish },
  { name: "Ensalada", icon: Salad },
  { name: "Postres",  icon: CakeSlice },
  { name: "Ofertas",  icon: Gift },
];

interface CategoryScrollProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
}

const CategoryScroll = ({ selected, onSelect }: CategoryScrollProps) => {
  return (
    <div className="mb-8">
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selected === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => onSelect(isActive ? null : cat.name)}
              className={`flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-xl transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border hover:border-primary text-muted-foreground"
              }`}
            >
              <Icon className="w-7 h-7" strokeWidth={1.5} />
              <span className="text-xs font-medium truncate w-full text-center">{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryScroll;
