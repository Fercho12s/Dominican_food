import {
  Beef,
  Pizza,
  UtensilsCrossed,
  Sandwich,
  Fish,
  Salad,
  CakeSlice,
  Gift,
  type LucideIcon,
} from "lucide-react";

export interface CategoryDefinition {
  id: number;
  name: string;
  icon: LucideIcon;
}

export const CATEGORIES: CategoryDefinition[] = [
  { id: 1, name: "Carnes", icon: Beef },
  { id: 2, name: "Pizza", icon: Pizza },
  { id: 3, name: "Pollo", icon: UtensilsCrossed },
  { id: 4, name: "Sandwich", icon: Sandwich },
  { id: 5, name: "Pescado", icon: Fish },
  { id: 6, name: "Ensalada", icon: Salad },
  { id: 7, name: "Postres", icon: CakeSlice },
  { id: 8, name: "Ofertas", icon: Gift },
];

export const CATEGORY_MAP: Record<number, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name])
);

export function getCategoryName(typeId: number | null): string {
  if (typeId === null) return "Otros";
  return CATEGORY_MAP[typeId] ?? "Otros";
}
