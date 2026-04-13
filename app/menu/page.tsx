"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SearchBar from "./_components/SearchBar";
import CategoryScroll from "./_components/CategoryScroll";
import DishCard from "./_components/DishCard";
import DishModal from "./_components/DishModal";
import FloatingCartIcon from "./_components/FloatingCartIcon";
import CartSidebar from "./_components/CartSidebar";
import { dishes } from "./_data/dishes";
import { useCart } from "@/context/CartContext";

const VIDEO_SRC =
  "https://www.youtube.com/embed/0Fs-4GiNxQ8?autoplay=1&mute=1&loop=1&playlist=0Fs-4GiNxQ8&start=10&end=6360&controls=0&rel=0&modestbranding=1&playsinline=1";

const STATS = [
  { value: "24", label: "Total Item" },
  { value: "24", label: "Category" },
  { value: "24", label: "Outlate" },
];

const MenuPage = () => {
  const router = useRouter();
  const { cartItems, addToCart, updateQuantity, removeItem, setCartOpen, cartOpen } =
    useCart();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<typeof dishes[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const openModal = (dish: typeof dishes[0]) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDish(null);
  };

  const filteredDishes = dishes.filter((d) => {
    const matchesCategory = !selectedCategory || d.category === selectedCategory;
    const matchesSearch   = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCheckout = () => {
    setCartOpen(false);
    router.push("/checkout");
  };

  return (
    <>
      {/* ── Contenido del menú ── */}
      <div className="min-h-screen bg-muted px-5 sm:px-8 lg:px-12 py-8">
        <div className="mx-auto max-w-[1200px] flex gap-8 relative">

          {/* Contenido principal */}
          <div className="flex-1 min-w-0">

            {/* Banner estático */}
            <div className="relative rounded-2xl overflow-hidden mb-6 h-40">
              <iframe
                src={VIDEO_SRC}
                allow="autoplay; encrypted-media"
                title="banner-bg"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500%] h-[500%] pointer-events-none"
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-2xl">
                    🍽️
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-card">Dominican Food</h2>
                    <p className="text-sm text-card/80">Fresco &amp; bueno</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  {STATS.map((s) => (
                    <div key={s.label} className="text-center">
                      <p className="text-xl font-bold text-primary">{s.value}</p>
                      <p className="text-xs text-card/80">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-card rounded-3xl p-6 shadow-sm">
              <SearchBar
                onCartToggle={() => setCartOpen(!cartOpen)}
                cartCount={cartCount}
                onSearch={setSearchQuery}
                searchQuery={searchQuery}
              />

              <CategoryScroll selected={selectedCategory} onSelect={setSelectedCategory} />

              <h2 className="text-xl font-bold text-foreground mb-4">
                {selectedCategory
                  ? selectedCategory
                  : searchQuery
                  ? `Resultados para "${searchQuery}"`
                  : "Platos populares"}
              </h2>

              {filteredDishes.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <p className="text-lg font-medium">No se encontraron platos</p>
                  <p className="text-sm mt-1">Intenta con otra búsqueda o categoría</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {filteredDishes.map((dish, index) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      isActive={false}
                      onAdd={addToCart}
                      onClick={openModal}
                      index={index}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Icono flotante de carrito a la derecha */}
          <FloatingCartIcon
            cartCount={cartCount}
            onCartToggle={() => setCartOpen(!cartOpen)}
          />
        </div>
      </div>

      {/* Carrito móvil como sidebar */}
      <CartSidebar
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <DishModal
        dish={selectedDish}
        isOpen={isModalOpen}
        onClose={closeModal}
        onAdd={(dish) => addToCart(dish)}
      />
    </>
  );
};

export default MenuPage;
