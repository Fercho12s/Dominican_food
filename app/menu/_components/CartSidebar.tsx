"use client";

import { useMemo } from "react";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import type { CartItem } from "@/types/menu";
import { getEffectivePrice } from "@/lib/utils";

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
  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + getEffectivePrice(item) * item.quantity,
        0
      ),
    [items]
  );

  const discount = 10;

  const total = useMemo(
    () => subtotal - subtotal * (discount / 100),
    [subtotal]
  );

  if (!isOpen) return null;

  return (
    <div className="fixed right-4 top-[72px] bottom-4 w-72 bg-card rounded-2xl shadow-xl p-5 flex flex-col z-30 animate-in slide-in-from-right duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-foreground">Mi carrito</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div
        className="flex-1 overflow-y-auto pr-1 mb-4 space-y-2"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "hsl(var(--muted)) transparent",
        }}
      >
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">Tu carrito está vacío</p>
        ) : (
          items.map((item) => (
            <div
              key={item.dish.id}
              className="flex items-center gap-2.5 bg-secondary/60 rounded-xl px-3 py-2.5 border border-border/50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.dish.image}
                alt={item.dish.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-muted flex-shrink-0"
                loading="lazy"
                width={40}
                height={40}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-foreground font-medium truncate">{item.dish.name}</p>
                {item.removedIngredients && item.removedIngredients.length > 0 && (
                  <p className="text-[10px] text-destructive truncate mt-0.5">
                    Sin: {item.removedIngredients.map((i) => i.name).join(", ")}
                  </p>
                )}
                {item.addedIngredients && item.addedIngredients.length > 0 && (
                  <p className="text-[10px] text-orange-500 truncate mt-0.5">
                    +{item.addedIngredients.map((i) => i.name).join(", ")}
                  </p>
                )}
                <div className="flex items-center gap-1.5 mt-1">
                  <button
                    onClick={() =>
                      item.quantity === 1
                        ? onRemoveItem(item.dish.id)
                        : onUpdateQuantity(item.dish.id, -1)
                    }
                    className="w-5 h-5 rounded-full bg-muted flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                  >
                    {item.quantity === 1 ? (
                      <Trash2 className="w-2.5 h-2.5" />
                    ) : (
                      <Minus className="w-2.5 h-2.5" />
                    )}
                  </button>
                  <span className="text-xs font-bold text-foreground w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.dish.id, 1)}
                    disabled={item.quantity >= item.dish.stock}
                    className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                      item.quantity >= item.dish.stock
                        ? "bg-muted text-muted-foreground cursor-not-allowed"
                        : "bg-primary text-primary-foreground hover:bg-primary/80 cursor-pointer"
                    }`}
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-xs font-semibold text-foreground whitespace-nowrap">
                  RD$ {(getEffectivePrice(item) * item.quantity * 150).toFixed(2)}
                </span>
                {((item.removedIngredients?.length ?? 0) > 0 || (item.addedIngredients?.length ?? 0) > 0) && (
                  <p className="text-[9px] text-muted-foreground line-through">
                    RD$ {(item.dish.price * item.quantity * 150).toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-border pt-3 space-y-2 mb-3 bg-secondary/40 rounded-xl p-3 flex-shrink-0">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Sub total</span>
          <span className="text-foreground font-semibold">RD$ {(subtotal * 150).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Descuento</span>
          <span className="text-primary font-semibold">- {discount}%</span>
        </div>
        <div className="flex justify-between text-xs font-bold border-t border-border/50 pt-1.5 mt-1">
          <span className="text-foreground">Total</span>
          <span className="text-success text-sm">RD$ {(total * 150).toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onCheckout}
        className="w-full py-2.5 rounded-full bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors flex-shrink-0"
      >
        Ir a checkout
      </button>
    </div>
  );
};

export default CartSidebar;
