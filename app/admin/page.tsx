"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  productsAPI,
  productTypesAPI,
  ordersAPI,
  extractIngredientsFromProducts,
  ApiProduct,
  ApiIngredient,
  ApiProductType,
  ApiOrderWithProducts,
} from "@/lib/api";
import { STATUS_LABELS } from "@/lib/constants";
import { AlertCircle, Loader2 } from "lucide-react";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [ingredients, setIngredients] = useState<ApiIngredient[]>([]);
  const [types, setTypes] = useState<ApiProductType[]>([]);
  const [orders, setOrders] = useState<ApiOrderWithProducts[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const results = await Promise.allSettled([
          productsAPI.getAll(),
          productTypesAPI.getAll(),
          ordersAPI.getAll(),
        ]);

        if (!controller.signal.aborted) {
          const productsData =
            results[0].status === "fulfilled" ? results[0].value : [];
          const typesData =
            results[1].status === "fulfilled" ? results[1].value : [];
          const ordersData =
            results[2].status === "fulfilled" ? results[2].value : [];

          // Extract unique ingredients from products
          const ingredientsData = extractIngredientsFromProducts(productsData);

          // Enriquecer órdenes con datos completos de productos
          const enrichedOrders = ordersData.map((order) => ({
            ...order,
            order_products: order.order_products.map((op) => {
              const fullProduct = productsData.find(
                (p) => p.id === op.product_id
              );
              return {
                ...op,
                product: fullProduct
                  ? { name: fullProduct.name, price: fullProduct.price }
                  : op.product,
              };
            }),
          }));

          setProducts(productsData);
          setIngredients(ingredientsData);
          setTypes(typesData);
          setOrders(enrichedOrders);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Error al cargar los datos"
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadData();
    return () => controller.abort();
  }, []);

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock < 10),
    [products]
  );
  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 5),
    [orders]
  );
  const totalInventoryValue = useMemo(
    () => products.reduce((sum, p) => sum + p.price * p.stock, 0),
    [products]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
          <p className="text-muted-foreground">Cargando datos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Resumen general de tu restaurante
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
          <AlertCircle className="text-destructive shrink-0" size={20} />
          <div className="text-sm text-destructive">{error}</div>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Productos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Productos activos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Órdenes Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Esperando preparación
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Ingredientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{ingredients.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Ingredientes disponibles
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tipos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{types.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Categorías de comida
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Últimas Órdenes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Últimas Órdenes</CardTitle>
          </CardHeader>
          <CardContent>
            {orders.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                No hay órdenes
              </p>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 5).map((order) => {
                  const status = STATUS_LABELS[order.status] || {
                    label: "Desconocido",
                    color: "bg-gray-100 text-gray-800",
                  };
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between border-b pb-3 last:border-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium">
                          Orden #{order.id}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.order_products.length} items
                        </p>
                      </div>
                      <Badge className={status.color}>
                        {status.label}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bajo Stock */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Productos Bajo Stock</CardTitle>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                Todos los productos tienen stock suficiente
              </p>
            ) : (
              <div className="space-y-3">
                {lowStockProducts.slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Stock: {product.stock} unidades
                      </p>
                    </div>
                    <Badge variant="destructive">Bajo</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Valor Total de Inventario */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Valor del Inventario</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-[#ff9f03]">
            RD${totalInventoryValue.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Suma de (precio × stock) de todos los productos
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
