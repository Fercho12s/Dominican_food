"use client";

import { useEffect, useState } from "react";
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
import { Button } from "@/components/ui/button";
import { ordersAPI, productsAPI, ApiOrderWithProducts, ApiProduct } from "@/lib/api";
import {
  enrichOrderWithProductData,
  getOrdersWithMissingProducts,
} from "@/lib/order-recovery";
import { STATUS_LABELS } from "@/lib/constants";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function RecoveryPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allOrders, setAllOrders] = useState<ApiOrderWithProducts[]>([]);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [problematicOrders, setProblematicOrders] = useState<ApiOrderWithProducts[]>([]);
  const [recoveredOrders, setRecoveredOrders] = useState<ApiOrderWithProducts[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    loadData();
    return () => controller.abort();
  }, []);

  const loadData = async () => {
    const controller = new AbortController();
    try {
      setLoading(true);
      const [ordersData, productsData] = await Promise.all([
        ordersAPI.getAll(),
        productsAPI.getAll(),
      ]);

      if (!controller.signal.aborted) {
        setAllOrders(ordersData);
        setProducts(productsData);

        // Identificar órdenes con problemas
        const problematic = getOrdersWithMissingProducts(ordersData);
        setProblematicOrders(problematic);

        // Intentar recuperar las órdenes enriqueciendo con datos de productos
        const recovered = await Promise.all(
          ordersData.map((order) =>
            enrichOrderWithProductData(order, productsData)
          )
        );
        setRecoveredOrders(recovered);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar datos");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    await loadData();
    toast.success("Datos recargados");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
      </div>
    );
  }

  const hasProblematicOrders = problematicOrders.length > 0;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recuperación de Órdenes</h1>
          <p className="text-muted-foreground mt-1">
            Identificar y recuperar órdenes con datos incompletos
          </p>
        </div>
        <Button onClick={handleRefresh} variant="outline" size="sm">
          Actualizar
        </Button>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
          <AlertCircle className="text-destructive shrink-0" size={20} />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Estado general */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allOrders.length}</div>
          </CardContent>
        </Card>

        <Card className={hasProblematicOrders ? "border-destructive/30" : "border-green-200"}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              {hasProblematicOrders ? "Órdenes con Problemas" : "Sin Problemas Detectados"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${hasProblematicOrders ? "text-destructive" : "text-green-600"}`}>
              {problematicOrders.length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Órdenes con problemas */}
      {hasProblematicOrders && (
        <Card className="border-destructive/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="text-destructive" size={20} />
              Órdenes Identificadas con Datos Incompletos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-semibold">ID Orden</TableHead>
                    <TableHead className="font-semibold">Usuario</TableHead>
                    <TableHead className="font-semibold">Items</TableHead>
                    <TableHead className="font-semibold">Problemas</TableHead>
                    <TableHead className="font-semibold">Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {problematicOrders.map((order) => {
                    const status = STATUS_LABELS[order.status] || {
                      label: "Desconocido",
                      color: "bg-gray-100 text-gray-800",
                    };
                    const missingData = order.order_products.filter(
                      (op) => !op.product?.name && !op.product_id
                    );

                    return (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">#{order.id}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {order.user_id}
                        </TableCell>
                        <TableCell>{order.order_products.length}</TableCell>
                        <TableCell>
                          <div className="text-sm space-y-1">
                            <p>
                              {missingData.length} item(s) sin product_id ni nombre
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={status.color}>{status.label}</Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Órdenes recuperadas exitosamente */}
      {recoveredOrders.length > 0 && (
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="text-green-600" size={20} />
              Estado de Recuperación de Órdenes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-semibold">ID Orden</TableHead>
                    <TableHead className="font-semibold">Productos Enriquecidos</TableHead>
                    <TableHead className="font-semibold">Estado</TableHead>
                    <TableHead className="font-semibold">Fecha</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recoveredOrders
                    .filter((order) => {
                      const original = allOrders.find((o) => o.id === order.id);
                      return original && original.order_products.length > 0;
                    })
                    .slice(0, 10)
                    .map((order) => {
                      const status = STATUS_LABELS[order.status] || {
                        label: "Desconocido",
                        color: "bg-gray-100 text-gray-800",
                      };
                      const productNames = order.order_products
                        .map((op) => op.product?.name || "Sin nombre")
                        .join(", ");

                      return (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">#{order.id}</TableCell>
                          <TableCell className="max-w-md truncate text-sm">
                            {productNames}
                          </TableCell>
                          <TableCell>
                            <Badge className={status.color}>{status.label}</Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {order.created_at
                              ? new Intl.DateTimeFormat("es-DO", {
                                  month: "short",
                                  day: "2-digit",
                                  year: "numeric",
                                }).format(new Date(order.created_at))
                              : "-"}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sin problemas */}
      {!hasProblematicOrders && allOrders.length > 0 && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="text-green-600 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="font-medium text-green-900">
                  Todas las órdenes tienen datos completos
                </p>
                <p className="text-sm text-green-800 mt-1">
                  No se detectaron órdenes con datos incompletos o faltantes.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
