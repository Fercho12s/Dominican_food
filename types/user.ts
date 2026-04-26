export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  postalCode: string;
}

export interface Invoice {
  id: string; // UUID
  orderId: number | null;
  userId: number;
  userEmail: string;
  profile: UserProfile;
  items: Array<{
    name: string;
    quantity: number;
    price: number; // precio unitario en USD
    removed?: string[];
    added?: string[];
  }>;
  subtotal: number; // USD
  discount: number; // porcentaje
  discountAmount: number; // USD
  total: number; // USD
  deliveryMethod: "store" | "delivery";
  createdAt: Date;
}
