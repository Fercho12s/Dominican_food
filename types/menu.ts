export interface Ingredient {
  id: number;
  name: string;
}

export interface Dish {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
  ingredients?: Ingredient[];
  stock: number;
  // legacy / frontend-only (no están en el backend)
  calories?: number;
  servings?: number;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  removedIngredients?: Ingredient[];
  addedIngredients?: Ingredient[];
}
