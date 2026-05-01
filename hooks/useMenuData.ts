import useSWR from "swr";
import { productsAPI, ingredientsAPI, type ApiProductWithIngredients, type ApiIngredient } from "@/lib/api";

const fetchProducts = () => productsAPI.getAll();
const fetchIngredients = () => ingredientsAPI.getAll().catch(() => [] as ApiIngredient[]);

export function useMenuData() {
  const { data: products, isLoading: loadingProducts, error: errorProducts } =
    useSWR<ApiProductWithIngredients[]>("products", fetchProducts, {
      revalidateOnFocus: false,
      dedupingInterval: 60_000,
    });

  const { data: ingredients = [], isLoading: loadingIngredients } =
    useSWR<ApiIngredient[]>("ingredients", fetchIngredients, {
      revalidateOnFocus: false,
      dedupingInterval: 300_000,
    });

  return {
    products: products ?? [],
    ingredients,
    loading: loadingProducts || loadingIngredients,
    error: errorProducts,
  };
}
