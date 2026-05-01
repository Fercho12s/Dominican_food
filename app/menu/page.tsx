"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import SearchBar from "./_components/SearchBar";
import CategoryScroll from "./_components/CategoryScroll";
import DishCard from "./_components/DishCard";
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

  const [vh, setVh] = useState(0);
  const [vw, setVw] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroGone, setHeroGone] = useState(false);
  const [contentRevealed, setContentRevealed] = useState(false);
  const doneRef = useRef(false); // evita doble trigger

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredDishes = dishes.filter((d) => {
    const matchesCategory = !selectedCategory || d.category === selectedCategory;
    const matchesSearch   = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    const h = window.innerHeight;
    const w = window.innerWidth;
    setVh(h);
    setVw(w);

    document.body.style.overflow = "hidden";

    const DURATION = 1200; // ms de la animación completa
    let animating = false;

    const complete = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      document.body.style.overflow = "";
      setHeroGone(true);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        setContentRevealed(true);
      }, 80);
    };

    const runAnimation = () => {
      if (animating || doneRef.current) return;
      animating = true;
      const animStart = performance.now();

      const tick = (now: number) => {
        const t = Math.min((now - animStart) / DURATION, 1);
        // ease-in-out cúbico
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setScrollProgress(eased);
        if (t < 1) requestAnimationFrame(tick);
        else complete();
      };

      requestAnimationFrame(tick);
    };

    const handleWheel = (e: WheelEvent) => {
      if (doneRef.current) return;
      e.preventDefault();
      if (e.deltaY > 0) runAnimation();
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY; };
    const handleTouchMove = (e: TouchEvent) => {
      if (doneRef.current) return;
      e.preventDefault();
      if (touchStartY - e.touches[0].clientY > 10) runAnimation();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (doneRef.current) return;
      if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) {
        e.preventDefault();
        runAnimation();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  const handleCheckout = () => {
    setCartOpen(false);
    router.push("/checkout");
  };

  // Márgenes horizontales para que el overlay encoja hacia la posición del banner
  const autoMargin = vw > 1280 ? (vw - 1280) / 2 : 0;
  const targetMH = autoMargin + 24; // centering automático + px-6 del contenedor

  const overlayH  = vh > 0 ? vh - scrollProgress * (vh - 160) : 0;
  const overlayMH = scrollProgress * targetMH;
  const overlayR  = scrollProgress * 16;
  const heroAlpha  = Math.max(0, 1 - scrollProgress * 2.2);
  const statsAlpha = Math.max(0, scrollProgress * 2.5 - 1.5);

  const showHero = !heroGone && vh > 0;

  return (
    <>
      {/* ── Overlay hero-to-banner ── */}
      {showHero && (
        <div
          className="fixed top-0 z-50 overflow-hidden bg-black"
          style={{
            left:         `${overlayMH}px`,
            right:        `${overlayMH}px`,
            height:       `${overlayH}px`,
            borderRadius: `${overlayR}px`,
          }}
        >
          {/* Video de fondo */}
          <iframe
            src={VIDEO_SRC}
            allow="autoplay; encrypted-media"
            title="banner-video"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: "177.78vh", minWidth: "100%",
              height: "56.25vw", minHeight: "100%",
            }}
          />

          {/* Degradado */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" />

          {/* Contenido del banner (aparece al final) */}
          <div
            className="absolute inset-0 flex items-center justify-between px-6"
            style={{ opacity: statsAlpha }}
          >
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

          {/* Texto hero (desaparece) */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none"
            style={{ opacity: heroAlpha }}
          >
            <h1 className="text-white text-7xl font-bold tracking-wider drop-shadow-2xl">
              Menú
            </h1>
            <p className="text-white/80 text-2xl font-light tracking-widest">
              Dominican Food
            </p>
          </div>

          {/* Indicador de scroll */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
            style={{ opacity: heroAlpha }}
          >
            <span className="text-white/60 text-[11px] tracking-[0.35em] uppercase">
              Scroll
            </span>
            <div className="flex flex-col items-center gap-[3px]">
              <ChevronDown className="w-5 h-5 text-white/90" style={{ animation: "bounce 1.4s infinite" }} />
              <ChevronDown className="w-5 h-5 text-white/50" style={{ animation: "bounce 1.4s infinite 0.18s" }} />
              <ChevronDown className="w-5 h-5 text-white/20" style={{ animation: "bounce 1.4s infinite 0.36s" }} />
            </div>
          </div>
        </div>
      )}

      {/* ── Backdrop que cubre el contenido mientras dura la animación hero ── */}
      {showHero && (
        <div className="fixed inset-0 z-40 bg-background" aria-hidden />
      )}

      {/* ── Contenido del menú ── */}
      <div
        className="min-h-screen bg-muted"
        style={{
          opacity: contentRevealed ? 1 : 0,
          transition: heroGone ? "opacity 0.5s ease" : "none",
        }}
      >
        <div className="max-w-7xl mt-10 mx-auto px-6 pt-10 pb-6">
          <div className="bg-card rounded-3xl p-6 shadow-sm">
            <SearchBar
              onCartToggle={() => setCartOpen(!cartOpen)}
              cartCount={cartCount}
              onSearch={setSearchQuery}
              searchQuery={searchQuery}
            />

            {/* Banner estático */}
            <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
              <iframe
                src={VIDEO_SRC}
                allow="autoplay; encrypted-media"
                title="banner-bg"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{
                  width: "177.78vh", minWidth: "100%",
                  height: "56.25vw", minHeight: "100%",
                }}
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
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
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
    </>
  );
};

export default MenuPage;
