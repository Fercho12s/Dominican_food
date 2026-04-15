/**
 * Mapeo de product_type ID → nombre de categoría
 * Estos IDs son asignados por la base de datos al correr el seed.
 * Si el seed asigna IDs distintos, actualiza este mapa con los valores del output.
 * Orden del seed: Carnes=1, Pizza=2, Pollo=3, Sandwich=4,
 *                 Pescado=5, Ensalada=6, Postres=7, Ofertas=8
 */
export const CATEGORY_MAP: Record<number, string> = {
  1: "Carnes",
  2: "Pizza",
  3: "Pollo",
  4: "Sandwich",
  5: "Pescado",
  6: "Ensalada",
  7: "Postres",
  8: "Ofertas",
};

export function getCategoryName(typeId: number | null): string {
  if (typeId === null) return "Otros";
  return CATEGORY_MAP[typeId] ?? "Otros";
}
