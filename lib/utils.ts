import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { CartItem } from "@/types/menu";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Cada ingrediente = 30% del precio dividido entre la cantidad base de ingredientes.
// Quitar → baja el precio; agregar extra → sube el precio.
export function getEffectivePrice(item: CartItem): number {
  const baseCount = item.dish.ingredients?.length ?? 0;
  const removed = item.removedIngredients?.length ?? 0;
  const added = item.addedIngredients?.length ?? 0;
  if (baseCount === 0 && added === 0) return item.dish.price;
  const perIngredient = baseCount > 0 ? (item.dish.price * 0.30) / baseCount : item.dish.price * 0.05;
  return item.dish.price - removed * perIngredient + added * perIngredient;
}

export function getIngredientDelta(item: CartItem): number {
  return getEffectivePrice(item) - item.dish.price;
}
