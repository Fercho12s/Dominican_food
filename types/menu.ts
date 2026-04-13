export interface Dish {
  id: number;
  name: string;
  category: string;
  calories: number;
  servings: number;
  price: number;
  image: string;
  description?: string;
  ingredients?: string[];
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}
