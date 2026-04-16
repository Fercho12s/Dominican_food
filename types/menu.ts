export interface Dish {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
  ingredients?: string[];
  // legacy / frontend-only (no están en el backend)
  calories?: number;
  servings?: number;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  removedIngredients?: string[];
}
