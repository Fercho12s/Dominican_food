"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { IoFastFoodOutline } from "react-icons/io5";
import { useAuth } from "@/context/AuthContext";
import SearchBar from "./_components/SearchBar";
import CategoryScroll from "./_components/CategoryScroll";
import DishCard from "./_components/DishCard";
import DishModal from "./_components/DishModal";
import FloatingCartIcon from "./_components/FloatingCartIcon";
import CartSidebar from "./_components/CartSidebar";
import { useCart } from "@/context/CartContext";
import { getCategoryName } from "@/lib/categoryMap";
import { useMenuData } from "@/hooks/useMenuData";
import { useDebounce } from "@/hooks/useDebounce";
import type { Dish, Ingredient } from "@/types/menu";
import type { ApiProductWithIngredients } from "@/lib/api";

const VIDEO_SRC =
  "https://www.youtube.com/embed/0Fs-4GiNxQ8?autoplay=1&mute=1&loop=1&playlist=0Fs-4GiNxQ8&start=10&end=6360&controls=0&rel=0&modestbranding=1&playsinline=1";

const MenuPage = () => {
  const router = useRouter();
  const { user } = useAuth();
  const { cartItems, addToCart, updateQuantity, removeItem, setCartOpen, cartOpen } =
    useCart();

  const { products, ingredients, loading, error } = useMenuData();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  if (error) {
    toast.error("No se pudo cargar el menú");
  }

  const productToDish = useCallback((p: ApiProductWithIngredients): Dish => ({
    id: p.id ?? 0,
    name: p.name,
    price: p.price,
    image: p.image_url ?? "/dishes/bistec-papas.png",
    description: p.description ?? undefined,
    category: getCategoryName(p.product_type),
    stock: p.stock,
    ingredients: p.ingredients.map((ing) => ({ id: ing.id, name: ing.name })),
  }), []);

  const dishes = useMemo(() => products.map(productToDish), [products, productToDish]);
  const allIngredients = ingredients;

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const totalProducts = dishes.length;

  const totalCategories = useMemo(
    () => new Set(dishes.map((d) => d.category)).size,
    [dishes]
  );

  const STATS = useMemo(
    () => [
      { value: String(totalProducts), label: "Platos" },
      { value: String(totalCategories), label: "Categorías" },
    ],
    [totalProducts, totalCategories]
  );

  const openModal = useCallback((dish: Dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedDish(null);
  }, []);

  const filteredDishes = useMemo(
    () =>
      dishes.filter((d) => {
        const matchesCategory = !selectedCategory || d.category === selectedCategory;
        const matchesSearch =
          !debouncedSearch || d.name.toLowerCase().includes(debouncedSearch.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    [dishes, selectedCategory, debouncedSearch]
  );

  const handleCheckout = useCallback(() => {
    setCartOpen(false);
    router.push("/checkout");
  }, [setCartOpen, router]);

  const handleAddToCart = useCallback(
    (dish: Dish, removedIngredients?: Ingredient[], addedIngredients?: Ingredient[]) => {
      if (!user) {
        toast.error("Debes iniciar sesión para agregar productos al carrito");
        router.push("/login");
        return;
      }
      addToCart(dish, removedIngredients, addedIngredients);
    },
    [addToCart, router, user]
  );

  return (
    <>
      <div className="min-h-screen bg-muted px-5 sm:px-8 lg:px-12 py-8">
        <div className="mx-auto max-w-[1200px] flex gap-8 relative">

          <div className="flex-1 min-w-0">

            {/* Banner */}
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
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                    <IoFastFoodOutline className="w-7 h-7 text-primary-foreground" />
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

              {/* Loading skeletons */}
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center animate-pulse">
                      <div className="w-44 h-44 rounded-full bg-muted-foreground/10 -mb-20" />
                      <div className="w-full rounded-2xl bg-muted-foreground/10 pt-24 pb-6 px-5">
                        <div className="h-5 bg-muted-foreground/20 rounded mb-3 mx-auto w-3/4" />
                        <div className="h-3 bg-muted-foreground/10 rounded mb-5 mx-auto w-full" />
                        <div className="flex justify-between items-center">
                          <div className="h-7 w-16 bg-muted-foreground/20 rounded" />
                          <div className="w-10 h-10 rounded-full bg-muted-foreground/20" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredDishes.length === 0 ? (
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
                      onAdd={handleAddToCart}
                      onClick={openModal}
                      index={index}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <FloatingCartIcon
            cartCount={cartCount}
            onCartToggle={() => setCartOpen(!cartOpen)}
          />
        </div>
      </div>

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
        allIngredients={allIngredients}
        onAdd={(dish, removed, added) => handleAddToCart(dish, removed, added)}
      />
    </>
  );
};

export default MenuPage;
