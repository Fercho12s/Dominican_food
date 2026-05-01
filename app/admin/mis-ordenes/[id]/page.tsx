"use client";

import { useEffect, useState, use } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ordersAPI, productsAPI, type ApiOrderWithProducts } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { STATUS_LABELS } from "@/lib/constants";
import { AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OrdenDetalle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, isLoading: userLoading } = useAuth();
  const router = useRouter();
  const [order, setOrder] = useState<ApiOrderWithProducts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userLoading && !user) {
      router.replace("/login");
      return;
    }

    if (!userLoading && user) {
      const controller = new AbortController();
      const loadOrder = async () => {
        try {
          setLoading(true);
          setError(null);
          const [ordersData, productsData] = await Promise.all([
            ordersAPI.getAll(),
            productsAPI.getAll(),
          ]);

          const foundOrder = ordersData.find((o) => o.id === parseInt(id));

          if (!controller.signal.aborted) {
            if (!foundOrder) {
              setError("Orden no encontrada");
              return;
            }
            if (foundOrder.user_id !== user.id) {
              setError("No tienes permiso para ver esta orden");
              return;
            }

            // Enriquecer productos con datos completos
            const enrichedOrder = {
              ...foundOrder,
              order_products: foundOrder.order_products.map((op) => {
                const fullProduct = productsData.find((p) => p.id === op.product_id);
                return {
                  ...op,
                  product: fullProduct
                    ? { name: fullProduct.name, price: fullProduct.price }
                    : op.product,
                };
              }),
            };

            setOrder(enrichedOrder);
          }
        } catch (err) {
          if (!controller.signal.aborted) {
            setError(err instanceof Error ? err.message : "Error al cargar la orden");
          }
        } finally {
          if (!controller.signal.aborted) {
            setLoading(false);
          }
        }
      };

      loadOrder();
      return () => controller.abort();
    }
  }, [user, userLoading, id, router]);

  if (userLoading || loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Detalles de la Orden</h1>
        </div>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
            <p className="text-muted-foreground">Cargando orden...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !order) {
    return (
      <div className="space-y-6">
        <Link
          href="/admin/mis-ordenes"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Volver a mis órdenes
        </Link>
        {error && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
            <AlertCircle className="text-destructive shrink-0" size={20} />
            <div className="text-sm text-destructive">{error}</div>
          </div>
        )}
      </div>
    );
  }

  const status = STATUS_LABELS[order.status] || {
    label: "Desconocido",
    color: "bg-gray-100 text-gray-800",
  };

  const orderDate = order.created_at
    ? new Intl.DateTimeFormat("es-DO", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date(order.created_at))
    : "Fecha desconocida";

  const itemCount = order.order_products.reduce(
    (sum, p) => sum + (p.quantity ?? 1),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight">Orden #{order.id}</h1>
            <Badge className={status.color}>{status.label}</Badge>
          </div>
          <p className="text-muted-foreground">{orderDate}</p>
        </div>
        <Link
          href="/admin/mis-ordenes"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-secondary"
        >
          <ArrowLeft size={16} />
          Volver
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Detalles principales */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Productos en la orden</CardTitle>
            </CardHeader>
            <CardContent>
              {order.order_products.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">
                  No hay productos en esta orden
                </p>
              ) : (
                <div className="space-y-3">
                  {order.order_products.map((product, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between border-b pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {product.product?.name || `Producto #${product.product_id}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Cantidad: {product.quantity}
                        </p>
                      </div>
                      {product.product?.price && (
                        <div className="text-right">
                          <p className="font-semibold text-foreground">
                            RD${(product.product.price * (product.quantity ?? 1)).toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            RD${product.product.price.toFixed(2)} c/u
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Resumen lateral */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Resumen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Artículos:</span>
                <span className="font-medium">{itemCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estado:</span>
                <Badge className={status.color} variant="outline">
                  {status.label}
                </Badge>
              </div>
              <div className="border-t pt-4">
                <p className="text-sm text-muted-foreground mb-2">Fecha de creación</p>
                <p className="font-medium text-foreground">{orderDate}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/30 border-secondary">
            <CardContent className="pt-6">
              <p className="text-xs text-muted-foreground mb-2">ID de Orden</p>
              <code className="text-sm font-mono text-foreground break-all">
                {order.id}
              </code>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
