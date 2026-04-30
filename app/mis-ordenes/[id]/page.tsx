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
          <div className="print:bg-white print:p-8 bg-white rounded-lg border border-border shadow-sm">
            {/* Header */}
            <div className="border-b-2 border-gray-300 pb-6 mb-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">AUREON</h2>
                  <p className="text-sm text-gray-600">Restaurante Dominicano</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">FACTURA</p>
                  <p className="text-sm text-gray-600">#{order.id}</p>
                </div>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                  <p className="text-gray-600 font-semibold mb-2">Información de Factura</p>
                  <p className="text-gray-900">
                    <strong>Fecha:</strong> {new Intl.DateTimeFormat("es-DO", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    }).format(new Date(order.created_at || new Date()))}
                  </p>
                  <p className="text-gray-900">
                    <strong>Hora:</strong> {new Intl.DateTimeFormat("es-DO", {
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(order.created_at || new Date()))}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold mb-2">Información del Pedido</p>
                  <p className="text-gray-900">
                    <strong>Estado:</strong> {status.label}
                  </p>
                  <p className="text-gray-900">
                    <strong>Total Artículos:</strong> {itemCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Tabla de ítems */}
            <div className="mb-8">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-3 font-semibold text-gray-900">Descripción</th>
                    <th className="text-center py-3 font-semibold text-gray-900 w-20">Cantidad</th>
                    <th className="text-right py-3 font-semibold text-gray-900 w-24">Precio</th>
                    <th className="text-right py-3 font-semibold text-gray-900 w-24">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {order.order_products.map((product, idx) => {
                    const lineTotal = (product.product?.price || 0) * (product.quantity ?? 1);
                    return (
                      <tr key={idx} className="border-b border-gray-200">
                        <td className="py-3 text-gray-900 font-medium">
                          {product.product?.name || `Producto #${product.product_id}`}
                        </td>
                        <td className="text-center py-3 text-gray-900">{product.quantity}</td>
                        <td className="text-right py-3 text-gray-900">
                          RD${(product.product?.price || 0).toFixed(2)}
                        </td>
                        <td className="text-right py-3 text-gray-900 font-medium">
                          RD${lineTotal.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Resumen de totales */}
            <div className="flex justify-end mb-8">
              <div className="w-80">
                <div className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900 font-medium">RD${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between py-3 border-t-2 border-gray-300 mt-2">
                  <span className="font-bold text-gray-900 text-lg">TOTAL</span>
                  <span className="font-bold text-gray-900 text-lg">RD${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t-2 border-gray-300 pt-6 text-center text-xs text-gray-600">
              <p>¡Gracias por su compra!</p>
              <p className="mt-1">Aureon Restaurante - Cocina Dominicana Auténtica</p>
              <p className="mt-4 text-gray-400">Factura generada digitalmente</p>
            </div>
          </div>

          {/* Detalles adicionales */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Detalles de la orden</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Estado</p>
                      <Badge className={status.color}>{status.label}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total de artículos</p>
                      <p className="font-medium">{itemCount}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Fecha de creación</p>
                    <p className="font-medium">{orderDate}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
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
