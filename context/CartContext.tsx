"use client";

import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react";
import type { CartItem, Dish, Ingredient } from "@/types/menu";

interface CartContextType {
  cartItems: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (dish: Dish, removedIngredients?: Ingredient[], addedIngredients?: Ingredient[]) => void;
  updateQuantity: (dishId: number, delta: number) => void;
  removeItem: (dishId: number) => void;
  clearCart: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = useCallback(
    (
      dish: Dish,
      removedIngredients: Ingredient[] = [],
      addedIngredients: Ingredient[] = [],
    ) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.dish.id === dish.id);
        if (existing) {
          return prev.map((item) =>
            item.dish.id === dish.id
              ? { ...item, quantity: item.quantity + 1, removedIngredients, addedIngredients }
              : item
          );
        }
        return [...prev, { dish, quantity: 1, removedIngredients, addedIngredients }];
      });
    },
    []
  );

  const updateQuantity = useCallback((dishId: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.dish.id === dishId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((dishId: number) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setCartOpen(false);
  }, []);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartOpen,
        setCartOpen,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
