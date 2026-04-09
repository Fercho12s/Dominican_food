"use client";

import { useRouter } from "next/navigation";
import CheckoutView from "./_components/CheckoutView";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, updateQuantity, removeItem } = useCart();

  return (
    <CheckoutView
      cartItems={cartItems}
      onBack={() => router.push("/menu")}
      onUpdateQuantity={updateQuantity}
      onRemoveItem={removeItem}
    />
  );
}
