"use client";

import { ShoppingCart } from "lucide-react";

interface FloatingCartIconProps {
  cartCount: number;
  onCartToggle: () => void;
}

const FloatingCartIcon = ({ cartCount, onCartToggle }: FloatingCartIconProps) => {
  return (
    <div className="hidden xl:block flex-shrink-0">
      <div className="sticky top-28">
        <button
          onClick={onCartToggle}
          className="relative w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer"
        >
          <ShoppingCart size={20} className="text-primary" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default FloatingCartIcon;
