"use client";

import { X, Plus, Minus, Trash2 } from "lucide-react";
import type { CartItem } from "@/types/menu";

interface CartSidebarProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (dishId: number, delta: number) => void;
  onRemoveItem: (dishId: number) => void;
  onCheckout: () => void;
}

const CartSidebar = ({
  items,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSidebarProps) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );
  const discount = 10;
  const total = subtotal - subtotal * (discount / 100);

  if (!isOpen) return null;

  return (
    <div className="fixed right-6 top-6 bottom-6 w-80 bg-card rounded-3xl shadow-lg p-6 flex flex-col z-40 animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-bold text-foreground">Mi carrito</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-3 mb-5 flex-1 overflow-y-auto scrollbar-hide">
        {items.map((item) => (
          <div
            key={item.dish.id}
            className="flex items-center gap-3 bg-secondary/60 rounded-xl px-4 py-3 border border-border/50"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.dish.image}
              alt={item.dish.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-muted"
              loading="lazy"
              width={44}
              height={44}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground font-medium truncate">{item.dish.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <button
                  onClick={() =>
                    item.quantity === 1
                      ? onRemoveItem(item.dish.id)
                      : onUpdateQuantity(item.dish.id, -1)
                  }
                  className="w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                >
                  {item.quantity === 1 ? (
                    <Trash2 className="w-3 h-3" />
                  ) : (
                    <Minus className="w-3 h-3" />
                  )}
                </button>
                <span className="text-sm font-bold text-foreground w-5 text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => onUpdateQuantity(item.dish.id, 1)}
                  className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/80 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
            <span className="text-sm font-semibold text-foreground whitespace-nowrap">
              {(item.dish.price * item.quantity * 150).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4 space-y-2 mb-4 bg-secondary/40 rounded-xl p-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Sub total</span>
          <span className="text-foreground font-semibold">RD$ {(subtotal * 150).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Descuento</span>
          <span className="text-primary font-semibold">- {discount}%</span>
        </div>
        <div className="flex justify-between text-sm font-bold border-t border-border/50 pt-2 mt-1">
          <span className="text-foreground">Total</span>
          <span className="text-success text-base">RD$ {(total * 150).toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onCheckout}
        className="w-full py-3 rounded-full bg-green-600 text-white font-semibold text-base hover:bg-green-700 transition-colors"
      >
        Ir a checkout
      </button>
    </div>
  );
};

export default CartSidebar;
