"use client";

import { useEffect, useState, use } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ordersAPI, productsAPI, type ApiOrderWithProducts } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { STATUS_LABELS } from "@/lib/constants";
import { AlertCircle, Loader2, ArrowLeft, Printer } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

          let ordersData = [];
          let productsData = [];

          try {
            ordersData = await ordersAPI.getAll();
          } catch (e) {
            console.error("Error loading orders:", e);
            ordersData = [];
          }

          try {
            productsData = await productsAPI.getAll();
          } catch (e) {
            console.error("Error loading products:", e);
            productsData = [];
          }

          if (!controller.signal.aborted) {
            const foundOrder = ordersData.find((o) => o.id === parseInt(id));

            if (!foundOrder) {
              setError("Orden no encontrada");
              return;
            }
            if (foundOrder.user_id !== user.id) {
              setError("No tienes permiso para ver esta orden");
              return;
            }

            // Log para ver todos los campos del order_product
            if (foundOrder.order_products && foundOrder.order_products.length > 0) {
              console.log("[ORDER_PRODUCT_FULL]", JSON.stringify(foundOrder.order_products[0], null, 2));
            }

            // Los productos ya vienen incluidos en order_products.products
            const enrichedOrder = {
              ...foundOrder,
              order_products: foundOrder.order_products.map((op) => {
                // El producto ya está en op.products
                const productInfo = {
                  name: op.products?.name || "Producto desconocido",
                  price: op.products?.price !== undefined ? op.products.price : 0,
                };

                return {
                  ...op,
                  product: productInfo,
                  product_id: op.products?.id, // Agregar product_id para compatibilidad
                };
              }),
            };

            setOrder(enrichedOrder);
          }
        } catch (err) {
          if (!controller.signal.aborted) {
            console.error("[ERROR] Unexpected error:", err);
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
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Detalles de la Orden</h1>
          </div>
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
              <p className="text-muted-foreground">Cargando orden...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !order) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-12 sm:py-16">
          <div className="space-y-6">
            <Link
              href="/mis-ordenes"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Volver a mis órdenes
            </Link>
            {error && (
              <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 flex gap-3">
                <AlertCircle className="text-destructive shrink-0 mt-0.5" size={20} />
                <div className="text-sm text-destructive">{error}</div>
              </div>
            )}
          </div>
        </div>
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

  const subtotal = order.order_products.reduce((sum, p) => {
    if (p.product?.price) {
      return sum + p.product.price * (p.quantity ?? 1);
    }
    return sum;
  }, 0);

  const handlePrint = () => {
    window.print();
  };

  // Agrupar productos por ID y sumar cantidades
  const groupedProducts = order.order_products.reduce(
    (acc, product) => {
      const existing = acc.find((p) => p.product_id === product.product_id);
      if (existing) {
        existing.quantity = (existing.quantity ?? 0) + (product.quantity ?? 1);
      } else {
        acc.push({ ...product, quantity: product.quantity ?? 1 });
      }
      return acc;
    },
    [] as typeof order.order_products
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Orden #{order.id}</h1>
                <Badge className={status.color}>{status.label}</Badge>
              </div>
              <p className="text-muted-foreground">{orderDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={handlePrint}
                variant="outline"
                size="sm"
                className="hidden print:hidden"
              >
                <Printer size={16} />
                Imprimir Factura
              </Button>
              <Link
                href="/mis-ordenes"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2 rounded-lg hover:bg-secondary"
              >
                <ArrowLeft size={16} />
                Volver
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Factura */}
          <div className="print:bg-white print:p-0 bg-white rounded-none print:rounded-none shadow-lg print:shadow-none">
            {/* Encabezado */}
            <div className="px-8 py-8 print:py-6 border-b-2 border-gray-200">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-3xl print:text-2xl font-bold text-gray-900 tracking-tight">AUREON</h1>
                  <p className="text-sm text-gray-600 mt-1">Restaurante Dominicano</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Factura</p>
                  <p className="text-xl print:text-lg font-bold text-gray-900 mt-1">#{order.id}</p>
                </div>
              </div>

              {/* Información de Factura y Cliente */}
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                  <p className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-3">Información de Factura</p>
                  <div className="space-y-1.5">
                    <p className="text-gray-900"><span className="font-medium">Fecha:</span> {new Intl.DateTimeFormat("es-DO", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }).format(new Date(order.created_at || new Date()))}</p>
                    <p className="text-gray-900"><span className="font-medium">Hora:</span> {new Intl.DateTimeFormat("es-DO", {
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(order.created_at || new Date()))}</p>
                  </div>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs font-semibold tracking-widest mb-3">Cliente</p>
                  <div className="space-y-1.5">
                    <p className="text-gray-900 font-medium">{user?.email || 'Cliente'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabla de Productos */}
            <div className="px-8 py-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide">Descripción</th>
                    <th className="text-center py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-20">Cantidad</th>
                    <th className="text-right py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-28">Precio</th>
                    <th className="text-right py-3 font-semibold text-gray-900 text-xs uppercase tracking-wide w-32">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {groupedProducts.map((product, idx) => {
                    const lineTotal = (product.product?.price || 0) * (product.quantity ?? 1);
                    const productName = product.product?.name ||
                      (product.product_id ? `Producto #${product.product_id}` : `Artículo #${idx + 1}`);
                    return (
                      <tr key={`${product.product_id}-${idx}`} className="border-b border-gray-100">
                        <td className="py-4 text-gray-900">
                          <p className="font-medium">{productName}</p>
                        </td>
                        <td className="py-4 text-center text-gray-900">{product.quantity}</td>
                        <td className="py-4 text-right text-gray-900">RD$ {(product.product?.price || 0).toFixed(2)}</td>
                        <td className="py-4 text-right text-gray-900 font-semibold">RD$ {lineTotal.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Resumen de Montos */}
            <div className="px-8 py-6 border-t-2 border-gray-300">
              <div className="max-w-xs ml-auto space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-medium">RD$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t-2 border-gray-300">
                  <span className="font-bold text-gray-900">TOTAL</span>
                  <span className="font-bold text-gray-900 text-lg">RD$ {subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Pie de página */}
            <div className="px-8 py-6 bg-gray-50 text-center border-t border-gray-200 print:border-t-0">
              <p className="text-sm text-gray-700">Gracias por su compra</p>
              <p className="text-xs text-gray-500 mt-2">Aureon Restaurante | Cocina Dominicana Auténtica</p>
              <p className="text-xs text-gray-400 mt-3">Factura generada digitalmente</p>
            </div>
          </div>

          {/* Detalles adicionales */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Detalles de la orden</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Número de Orden</p>
                      <p className="text-2xl font-bold text-[#ff9f03]">#{order.id}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Estado</p>
                      <Badge className={status.color}>{status.label}</Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total de artículos</p>
                      <p className="font-medium text-lg">{itemCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total</p>
                      <p className="font-bold text-lg">RD$ {subtotal.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground mb-1">Fecha de creación</p>
                    <p className="font-medium">{orderDate}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="bg-secondary/30 border-secondary">
                <CardHeader>
                  <CardTitle className="text-base">Cliente</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Email</p>
                    <p className="font-medium text-sm break-all">{user?.email || '-'}</p>
                  </div>
                  <div className="pt-3 border-t space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Teléfono</p>
                      <p className="text-sm">No registrado</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Dirección</p>
                      <p className="text-sm">Entrega en local</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos de impresión */}
      <style jsx>{`
        @media print {
          body {
            background: white;
            margin: 0;
            padding: 0;
          }
          .hidden.print\:hidden {
            display: none !important;
          }
          .print\:bg-white {
            background: white !important;
          }
          .print\:p-8 {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
