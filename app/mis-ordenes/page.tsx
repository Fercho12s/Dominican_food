"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ordersAPI, productsAPI, type ApiOrderWithProducts } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { STATUS_LABELS } from "@/lib/constants";
import { AlertCircle, Loader2, ShoppingBag, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function MisOrdenes() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<ApiOrderWithProducts[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
      return;
    }

    if (!isLoading && user) {
      const controller = new AbortController();
      const loadOrders = async () => {
        try {
          setLoading(true);
          setError(null);
          const [ordersData, productsData] = await Promise.all([
            ordersAPI.getAll(),
            productsAPI.getAll(),
          ]);

          if (!controller.signal.aborted) {
            const userOrders = ordersData.filter((o) => o.user_id === user.id);
            const enrichedOrders = userOrders.map((order) => ({
              ...order,
              order_products: order.order_products.map((op) => {
                const fullProduct = productsData.find((p) => p.id === op.product_id);
                return {
                  ...op,
                  product: fullProduct
                    ? { name: fullProduct.name, price: fullProduct.price }
                    : op.product,
                };
              }),
            }));

            setOrders(enrichedOrders.sort((a, b) => {
              if (!a.created_at) return 1;
              if (!b.created_at) return -1;
              return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
            }));
          }
        } catch (err) {
          if (!controller.signal.aborted) {
            setError(err instanceof Error ? err.message : "Error al cargar órdenes");
          }
        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      };

      loadOrders();
      return () => controller.abort();
    }
  }, [user, isLoading, router]);

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Tus Órdenes</h1>
            <p className="text-lg text-muted-foreground mt-3">Historial de tus pedidos</p>
          </div>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
              <p className="text-muted-foreground">Cargando órdenes...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Tus Órdenes</h1>
            <p className="text-lg text-muted-foreground">
              Historial completo de {orders.length} {orders.length === 1 ? "orden" : "órdenes"}
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 flex gap-3">
              <AlertCircle className="text-destructive shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-destructive">{error}</div>
            </div>
          )}

          {orders.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 sm:py-20">
                <ShoppingBag className="w-14 h-14 text-muted-foreground/30 mb-6" />
                <h3 className="text-xl font-semibold text-foreground mb-3">Sin órdenes aún</h3>
                <p className="text-sm text-muted-foreground mb-8 text-center max-w-xs">
                  No tienes órdenes registradas. ¡Realiza tu primer pedido en nuestro menú!
                </p>
                <Link
                  href="/menu"
                  className="px-6 py-2.5 bg-[#ff9f03] text-black rounded-lg hover:bg-[#ff9f03]/90 transition-colors font-medium"
                >
                  Explorar Menú
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const status = STATUS_LABELS[order.status] || {
                  label: "Desconocido",
                  color: "bg-gray-100 text-gray-800",
                };
                const itemCount = order.order_products.reduce(
                  (sum, p) => sum + (p.quantity ?? 1),
                  0
                );
                const orderDate = order.created_at
                  ? new Intl.DateTimeFormat("es-DO", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(order.created_at))
                  : "Fecha desconocida";

                // Agrupar productos por product_id
                const groupedProducts = order.order_products.reduce(
                  (acc, product) => {
                    const existing = acc.find((p) => p.product_id === product.product_id);
                    if (existing) {
                      existing.quantity = (existing.quantity ?? 0) + (product.quantity ?? 1);
                    } else {
                      acc.push({ ...product });
                    }
                    return acc;
                  },
                  [] as typeof order.order_products
                );

                const productSummary = groupedProducts
                  .map((p) => {
                    const name = p.product?.name || `Producto #${p.product_id}`;
                    const qty = p.quantity ?? 1;
                    return qty > 1 ? `${name} x${qty}` : name;
                  })
                  .join(", ");

                return (
                  <Link key={order.id} href={`/mis-ordenes/${order.id}`}>
                    <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer border-border/60 hover:border-[#ff9f03]/30">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="space-y-2 flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="font-semibold text-base text-foreground">
                                Orden #{order.id}
                              </h3>
                              <Badge className={`${status.color} text-xs`}>{status.label}</Badge>
                            </div>
                            <div className="text-xs text-muted-foreground line-clamp-2">
                              {productSummary}
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1.5">
                                <span className="font-medium">{itemCount}</span>
                                {itemCount === 1 ? "artículo" : "artículos"}
                              </span>
                              <span className="hidden sm:inline">•</span>
                              <span>{orderDate}</span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
