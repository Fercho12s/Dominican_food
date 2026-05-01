"use client";

import { CATEGORIES } from "@/lib/categoryMap";
import { useCallback } from "react";

interface CategoryScrollProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
}

const CategoryScroll = ({ selected, onSelect }: CategoryScrollProps) => {
  const handleSelect = useCallback((categoryName: string, isActive: boolean) => {
    onSelect(isActive ? null : categoryName);
  }, [onSelect]);

  return (
    <div className="mb-8">
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selected === cat.name;
          return (
            <button
              key={cat.id}
              onClick={() => handleSelect(cat.name, isActive)}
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
