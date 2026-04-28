"use client";

import { Search, Pizza, ShoppingCart } from "lucide-react";

interface SearchBarProps {
  onCartToggle?: () => void;
  cartCount?: number;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

const SearchBar = ({
  onCartToggle,
  cartCount = 0,
  onSearch,
  searchQuery = "",
}: SearchBarProps) => {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch?.(e.target.value)}
          placeholder="Buscar plato..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex gap-2">
        <button className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-muted-foreground cursor-pointer">
          <Pizza className="w-5 h-5" strokeWidth={1.5} />
        </button>
        <button
          onClick={onCartToggle}
          className="relative w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-muted-foreground cursor-pointer"
        >
          <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
