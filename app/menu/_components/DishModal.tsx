"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Flame, Users, ChefHat } from "lucide-react";
import type { Dish } from "@/types/menu";

interface DishModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  onAdd: (dish: Dish, removedIngredients: string[]) => void;
}

const DishModal = ({ dish, isOpen, onClose, onAdd }: DishModalProps) => {
  // removedIngredients: los que el usuario NO quiere
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);

  // Resetear selección cada vez que se abre un plato nuevo
  useEffect(() => {
    if (isOpen) setRemovedIngredients([]);
  }, [isOpen, dish?.id]);

  if (!dish) return null;

  const hasIngredients = dish.ingredients && dish.ingredients.length > 0;

  const toggleIngredient = (ingredient: string) => {
    setRemovedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const handleAdd = () => {
    onAdd(dish, removedIngredients);
    onClose();
  };

  const allIncluded = removedIngredients.length === 0;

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
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-card rounded-t-2xl sm:rounded-2xl shadow-2xl"
          >
            {/* Botón cerrar */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 z-10 w-9 h-9 rounded-full bg-foreground/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-foreground/40 transition-colors"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            {/* Imagen */}
            <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl sm:rounded-t-2xl">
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
              {/* Info rápida */}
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
                <span className="text-xl font-bold text-primary">
                  RD$ {(dish.price * 150).toFixed(2)}
                </span>
              </div>

              {/* Descripción */}
              {dish.description && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {dish.description}
                </p>
              )}

              {/* Ingredientes seleccionables */}
              {hasIngredients && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <ChefHat size={14} className="text-primary" />
                    <h3 className="text-xs font-semibold text-foreground">
                      Personaliza tu plato
                    </h3>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      Toca para quitar ingredientes
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dish.ingredients!.map((ingredient) => {
                      const isRemoved = removedIngredients.includes(ingredient);
                      return (
                        <button
                          key={ingredient}
                          onClick={() => toggleIngredient(ingredient)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 border ${
                            isRemoved
                              ? "bg-muted text-muted-foreground border-border/40 line-through opacity-60"
                              : "bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
                          }`}
                        >
                          {!isRemoved && (
                            <span className="w-3.5 h-3.5 rounded-full bg-primary/20 flex items-center justify-center">
                              <svg className="w-2 h-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                          )}
                          {isRemoved && (
                            <span className="w-3.5 h-3.5 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                              <X size={8} className="text-muted-foreground" />
                            </span>
                          )}
                          {ingredient}
                        </button>
                      );
                    })}
                  </div>
                  {!allIncluded && (
                    <p className="text-[10px] text-destructive mt-2">
                      Sin: {removedIngredients.join(", ")}
                    </p>
                  )}
                </div>
              )}

              {/* Botón agregar */}
              <button
                onClick={handleAdd}
                className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.98] transition-all"
              >
                <Plus size={16} />
                {allIncluded
                  ? "Agregar al carrito"
                  : `Agregar sin ${removedIngredients.length} ingrediente${removedIngredients.length > 1 ? "s" : ""}`}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DishModal;
