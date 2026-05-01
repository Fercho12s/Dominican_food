"use client";

import { useEffect, useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  productsAPI,
  ordersAPI,
  productTypesAPI,
  ApiProduct,
  ApiOrderWithProducts,
  ApiProductType,
} from "@/lib/api";
import { STATUS_LABELS } from "@/lib/constants";
import { Loader2, AlertCircle } from "lucide-react";

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [orders, setOrders] = useState<ApiOrderWithProducts[]>([]);
  const [types, setTypes] = useState<ApiProductType[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const loadData = async () => {
      try {
        setLoading(true);
        const [productsData, ordersData, typesData] = await Promise.all([
          productsAPI.getAll(),
          ordersAPI.getAll(),
          productTypesAPI.getAll(),
        ]);

        if (!controller.signal.aborted) {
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
          setOrders(enrichedOrders);
          setTypes(typesData);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : "Error al cargar datos");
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

  // Calcular estadísticas (ANTES del early return - fix hooks violation)
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const deliveredOrders = useMemo(
    () => orders.filter((o) => o.status === 3).length,
    [orders]
  );
  const activeProducts = useMemo(
    () => products.filter((p) => p.stock > 0).length,
    [products]
  );
  const totalInventoryValue = useMemo(
    () => products.reduce((sum, p) => sum + p.price * p.stock, 0),
    [products]
  );

  const ordersByStatus = useMemo(() => ({
    pending: orders.filter((o) => o.status === 0).length,
    preparing: orders.filter((o) => o.status === 1).length,
    ready: orders.filter((o) => o.status === 2).length,
    delivered: orders.filter((o) => o.status === 3).length,
    cancelled: orders.filter((o) => o.status === 4).length,
  }), [orders]);

  const productPopularity = useMemo(() =>
    products
      .map((p) => ({
        ...p,
        orderCount: orders.filter((o) =>
          o.order_products.some((op) => op.product_id === p.id)
        ).length,
      }))
      .sort((a, b) => b.orderCount - a.orderCount)
      .slice(0, 10),
    [products, orders]
  );

  const productsByType = useMemo(
    () => types.map((t) => ({
      ...t,
      count: products.filter((p) => p.product_type === t.id).length,
    })),
    [types, products]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analíticas</h1>
        <p className="text-muted-foreground mt-2">
          Resumen de estadísticas y métricas clave
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
          <AlertCircle className="text-destructive shrink-0" size={20} />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Valor Inventario
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#ff9f03]">
              RD${totalInventoryValue.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Suma de precio × stock
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Órdenes Entregadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deliveredOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {totalOrders > 0
                ? `${((deliveredOrders / totalOrders) * 100).toFixed(1)}% del total`
                : "0%"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Historial completo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Productos Activos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProducts}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Con stock disponible
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Productos Totales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground mt-1">
              En el catálogo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Órdenes Pendientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">
              {ordersByStatus.pending}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Esperando preparación
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Estados de Órdenes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Distribución de Órdenes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600 mb-1">
                {ordersByStatus.pending}
              </div>
              <p className="text-sm text-muted-foreground">Pendiente</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                {ordersByStatus.preparing}
              </div>
              <p className="text-sm text-muted-foreground">En prep.</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {ordersByStatus.ready}
              </div>
              <p className="text-sm text-muted-foreground">Listo</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-600 mb-1">
                {ordersByStatus.delivered}
              </div>
              <p className="text-sm text-muted-foreground">Entregado</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-1">
                {ordersByStatus.cancelled}
              </div>
              <p className="text-sm text-muted-foreground">Cancelado</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Productos Más Populares */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Productos Más Populares</CardTitle>
          </CardHeader>
          <CardContent>
            {productPopularity.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                Sin datos
              </p>
            ) : (
              <div className="space-y-3">
                {productPopularity.map((product, idx) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-sm font-semibold text-muted-foreground w-6">
                        #{idx + 1}
                      </span>
                      <span className="text-sm font-medium truncate">
                        {product.name}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[#ff9f03]">
                      {product.orderCount} órdenes
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Productos por Categoría */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Productos por Categoría</CardTitle>
          </CardHeader>
          <CardContent>
            {productsByType.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">
                Sin categorías
              </p>
            ) : (
              <div className="space-y-3">
                {productsByType.map((type) => (
                  <div
                    key={type.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0"
                  >
                    <span className="text-sm font-medium">{type.name}</span>
                    <Badge variant="secondary">{type.count}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Productos por Ingresos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Top Productos por Ingresos</CardTitle>
        </CardHeader>
        <CardContent>
          {products.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Sin productos
            </p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-semibold">Producto</TableHead>
                    <TableHead className="font-semibold text-right">
                      Precio
                    </TableHead>
                    <TableHead className="font-semibold text-right">
                      Stock
                    </TableHead>
                    <TableHead className="font-semibold text-right">
                      Ingresos Potenciales
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products
                    .map((p) => ({
                      ...p,
                      potential: (p.price || 0) * (p.stock || 0),
                    }))
                    .sort((a, b) => b.potential - a.potential)
                    .slice(0, 10)
                    .map((product) => (
                      <TableRow key={product.id}>
                        <TableCell className="font-medium">
                          {product.name}
                        </TableCell>
                        <TableCell className="text-right">
                          RD${product.price?.toFixed(2) || "0.00"}
                        </TableCell>
                        <TableCell className="text-right">
                          {product.stock}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-[#ff9f03]">
                          RD${product.potential.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
