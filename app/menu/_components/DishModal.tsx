"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Flame, Users, ChefHat, Minus } from "lucide-react";
import type { Dish, Ingredient } from "@/types/menu";

interface DishModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  allIngredients: Ingredient[];
  onAdd: (dish: Dish, removedIngredients: Ingredient[], addedIngredients: Ingredient[]) => void;
}

const DishModal = ({ dish, isOpen, onClose, allIngredients, onAdd }: DishModalProps) => {
  const [removedIds, setRemovedIds] = useState<Set<number>>(new Set());
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (isOpen) {
      setRemovedIds(new Set());
      setAddedIds(new Set());
    }
  }, [isOpen, dish?.id]);

  const baseIngredients = dish?.ingredients ?? [];

  // Ingredientes extra disponibles (los que no son parte base del plato)
  const extraIngredients = useMemo(
    () => allIngredients.filter((ing) => !baseIngredients.some((b) => b.id === ing.id)),
    [allIngredients, baseIngredients],
  );

  // Precio por ingrediente base
  const perIngredient =
    baseIngredients.length > 0
      ? (dish!.price * 0.30) / baseIngredients.length
      : dish
      ? dish.price * 0.05
      : 0;

  const currentPrice = dish
    ? dish.price - removedIds.size * perIngredient + addedIds.size * perIngredient
    : 0;

  const priceDelta = dish ? currentPrice - dish.price : 0;

  const toggleRemove = (ing: Ingredient) => {
    setRemovedIds((prev) => {
      const next = new Set(prev);
      next.has(ing.id) ? next.delete(ing.id) : next.add(ing.id);
      return next;
    });
  };

  const toggleAdd = (ing: Ingredient) => {
    setAddedIds((prev) => {
      const next = new Set(prev);
      next.has(ing.id) ? next.delete(ing.id) : next.add(ing.id);
      return next;
    });
  };

  const handleAdd = () => {
    if (!dish) return;
    const removed = baseIngredients.filter((i) => removedIds.has(i.id));
    const added = allIngredients.filter((i) => addedIds.has(i.id));
    onAdd(dish, removed, added);
    onClose();
  };

  if (!dish) return null;

  const hasBase = baseIngredients.length > 0;
  const hasExtra = extraIngredients.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-card rounded-t-2xl sm:rounded-2xl shadow-2xl"
          >
            {/* Cerrar */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 w-9 h-9 rounded-full bg-foreground/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-foreground/40 transition-colors"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            {/* Imagen */}
            <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-primary text-primary-foreground text-[10px] font-semibold mb-1.5">
                  {dish.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                  {dish.name}
                </h2>
              </div>
            </div>

            {/* Contenido */}
            <div className="p-5 space-y-5">

              {/* Precio dinámico */}
              <div className="flex items-center gap-3">
                {dish.calories != null && (
                  <>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Flame size={13} className="text-primary" />
                      <span className="text-xs font-medium">{dish.calories} cal</span>
                    </div>
                    <div className="w-px h-3.5 bg-border" />
                  </>
                )}
                {dish.servings != null && (
                  <>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users size={13} className="text-primary" />
                      <span className="text-xs font-medium">{dish.servings} pers.</span>
                    </div>
                    <div className="w-px h-3.5 bg-border" />
                  </>
                )}
                <div className="flex-1" />
                <div className="text-right">
                  <div className="flex items-baseline gap-1.5 justify-end">
                    <span className="text-xl font-bold text-primary">
                      RD$ {(currentPrice * 150).toFixed(2)}
                    </span>
                    {priceDelta !== 0 && (
                      <span
                        className={`text-xs font-medium ${
                          priceDelta < 0 ? "text-green-600" : "text-orange-500"
                        }`}
                      >
                        {priceDelta < 0 ? "▼" : "▲"}{" "}
                        RD$ {Math.abs(priceDelta * 150).toFixed(2)}
                      </span>
                    )}
                  </div>
                  {priceDelta !== 0 && (
                    <p className="text-[10px] text-muted-foreground line-through text-right">
                      RD$ {(dish.price * 150).toFixed(2)}
                    </p>
                  )}
                </div>
              </div>

              {/* Descripción */}
              {dish.description && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              )}

              {/* ── Ingredientes base (quitar) ── */}
              {hasBase && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <ChefHat size={14} className="text-primary" />
                    <h3 className="text-xs font-semibold text-foreground">
                      Ingredientes incluidos
                    </h3>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      Toca para quitar
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {baseIngredients.map((ing) => {
                      const isRemoved = removedIds.has(ing.id);
                      return (
                        <button
                          key={ing.id}
                          onClick={() => toggleRemove(ing)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 border ${
                            isRemoved
                              ? "bg-muted text-muted-foreground border-border/40 line-through opacity-60"
                              : "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
                          }`}
                        >
                          {isRemoved ? (
                            <X size={9} className="text-muted-foreground" />
                          ) : (
                            <span className="w-3 h-3 rounded-full bg-primary/20 flex items-center justify-center">
                              <svg className="w-2 h-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                          )}
                          {ing.name}
                        </button>
                      );
                    })}
                  </div>
                  {removedIds.size > 0 && (
                    <p className="text-[10px] text-green-600 mt-2">
                      Ahorro: RD$ {(removedIds.size * perIngredient * 150).toFixed(2)} — Sin:{" "}
                      {baseIngredients
                        .filter((i) => removedIds.has(i.id))
                        .map((i) => i.name)
                        .join(", ")}
                    </p>
                  )}
                </div>
              )}

              {/* ── Ingredientes extra (añadir) ── */}
              {hasExtra && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Plus size={14} className="text-orange-500" />
                    <h3 className="text-xs font-semibold text-foreground">
                      Añadir ingredientes
                    </h3>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      +RD$ {(perIngredient * 150).toFixed(2)} c/u
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {extraIngredients.map((ing) => {
                      const isAdded = addedIds.has(ing.id);
                      return (
                        <button
                          key={ing.id}
                          onClick={() => toggleAdd(ing)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 border ${
                            isAdded
                              ? "bg-orange-500/15 text-orange-600 border-orange-400/40"
                              : "bg-muted text-muted-foreground border-border/40 hover:border-orange-400/50 hover:text-orange-600"
                          }`}
                        >
                          {isAdded ? (
                            <Minus size={9} />
                          ) : (
                            <Plus size={9} />
                          )}
                          {ing.name}
                        </button>
                      );
                    })}
                  </div>
                  {addedIds.size > 0 && (
                    <p className="text-[10px] text-orange-500 mt-2">
                      Extra: +RD$ {(addedIds.size * perIngredient * 150).toFixed(2)} —{" "}
                      {allIngredients
                        .filter((i) => addedIds.has(i.id))
                        .map((i) => i.name)
                        .join(", ")}
                    </p>
                  )}
                </div>
              )}

              {/* Stock info */}
              {dish.stock === 0 && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-xs text-destructive font-medium">Agotado</p>
                </div>
              )}

              {/* Botón agregar */}
              <button
                onClick={handleAdd}
                disabled={dish.stock === 0}
                className={`w-full h-11 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                  dish.stock === 0
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]"
                }`}
              >
                <Plus size={16} />
                {removedIds.size === 0 && addedIds.size === 0
                  ? "Agregar al carrito"
                  : `Agregar — RD$ ${(currentPrice * 150).toFixed(2)}`}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DishModal;
