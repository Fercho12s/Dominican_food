"use client";

import { Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import type { CartItem, Dish } from "@/types/menu";

interface CartContentProps {
  items: CartItem[];
  onUpdateQuantity: (dishId: number, delta: number) => void;
  onRemoveItem: (dishId: number) => void;
  onCheckout: () => void;
  cartCount: number;
  onCartToggle: () => void;
}

const CartContent = ({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  cartCount,
  onCartToggle,
}: CartContentProps) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );
  const discount = 10;
  const total = subtotal - subtotal * (discount / 100);

  return (
    <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <ShoppingCart size={16} className="text-primary" />
          </div>
          <h3 className="text-sm font-bold text-foreground">Mi carrito</h3>
        </div>
        {cartCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-8">
          <ShoppingCart size={32} className="mx-auto text-muted-foreground/40 mb-2" />
          <p className="text-xs text-muted-foreground">Tu carrito está vacío</p>
        </div>
      ) : (
        <>
          {/* Items */}
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
            {items.map((item) => (
              <div
                key={item.dish.id}
                className="flex items-center gap-2.5 bg-secondary/60 rounded-xl px-3 py-2.5 border border-border/50"
              >
                <img
                  src={item.dish.image}
                  alt={item.dish.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-muted flex-shrink-0"
                  width={40}
                  height={40}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground font-medium truncate">{item.dish.name}</p>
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
                      className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/80 transition-colors"
                    >
                      <Plus className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
                <span className="text-xs font-semibold text-foreground whitespace-nowrap flex-shrink-0">
                  RD$ {(item.dish.price * item.quantity * 150).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Totales */}
          <div className="border-t border-border pt-3 space-y-2 mb-4 bg-secondary/40 rounded-xl p-3">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Sub total</span>
              <span className="text-foreground font-semibold">RD$ {(subtotal * 150).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Descuento</span>
              <span className="text-primary font-semibold">- {discount}%</span>
            </div>
            <div className="flex justify-between text-xs font-bold border-t border-border/50 pt-2 mt-1">
              <span className="text-foreground">Total</span>
              <span className="text-success text-sm">RD$ {(total * 150).toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout */}
          <button
            onClick={onCheckout}
            className="w-full py-2.5 rounded-xl bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors"
          >
            Ir a checkout
          </button>
        </>
      )}
    </div>
  );
};

export default CartContent;
