import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { CartItem } from "@/types/menu";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Ingredientes = 30% del precio del plato, distribuido por igual entre cada ingrediente
export function getEffectivePrice(item: CartItem): number {
  const total = item.dish.ingredients?.length || 0;
  const removed = item.removedIngredients?.length || 0;
  if (total === 0 || removed === 0) return item.dish.price;
  const saving = (removed / total) * 0.30 * item.dish.price;
  return item.dish.price - saving;
}
