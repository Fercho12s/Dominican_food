"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ordersAPI, productsAPI, ApiOrderWithProducts } from "@/lib/api";
import { STATUS_LABELS } from "@/lib/constants";
import { Loader2, AlertCircle, Info } from "lucide-react";
import { toast } from "sonner";

const MOCK_ORDERS: ApiOrderWithProducts[] = [
  {
    id: 1,
    user_id: "user-demo-1",
    status: 0,
    created_at: "2026-04-29T10:30:00",
    order_products: [
      {
        product_id: 1,
        quantity: 2,
        product: { name: "Bistec con Papas", price: 4.5 },
      },
      {
        product_id: 5,
        quantity: 1,
        product: { name: "Pechuga a la Parrilla", price: 4.0 },
      },
    ],
  },
  {
    id: 2,
    user_id: "user-demo-2",
    status: 1,
    created_at: "2026-04-29T10:15:00",
    order_products: [
      {
        product_id: 3,
        quantity: 1,
        product: { name: "Lomo al Punto", price: 7.5 },
      },
    ],
  },
  {
    id: 3,
    user_id: "user-demo-3",
    status: 2,
    created_at: "2026-04-29T09:45:00",
    order_products: [
      {
        product_id: 2,
        quantity: 1,
        product: { name: "Chuleta a la Parrilla", price: 6.5 },
      },
      {
        product_id: 6,
        quantity: 1,
        product: { name: "Pinchos Dominicanos", price: 5.0 },
      },
    ],
  },
  {
    id: 4,
    user_id: "user-demo-4",
    status: 3,
    created_at: "2026-04-29T09:00:00",
    order_products: [
      {
        product_id: 4,
        quantity: 2,
        product: { name: "Filete con Vegetales", price: 5.5 },
      },
    ],
  },
  {
    id: 5,
    user_id: "user-demo-5",
    status: 4,
    created_at: "2026-04-28T18:30:00",
    order_products: [
      {
        product_id: 1,
        quantity: 1,
        product: { name: "Bistec con Papas", price: 4.5 },
      },
    ],
  },
];

export default function OrdenesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<ApiOrderWithProducts[]>([]);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    loadOrders();
    return () => controller.abort();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const [ordersData, productsData] = await Promise.all([
        ordersAPI.getAll(),
        productsAPI.getAll(),
      ]);

      const enrichedOrders = ordersData.map((order) => ({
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

      setOrders(enrichedOrders);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar órdenes");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: number) => {
    try {
      setUpdatingId(id);
      await ordersAPI.updateStatus(id, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
      toast.success("Estado actualizado");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al actualizar");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-[#ff9f03]" size={32} />
      </div>
    );
  }

  const displayOrders = orders.length > 0 ? orders : MOCK_ORDERS;
  const isShowingMock = orders.length === 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Órdenes</h1>
        <p className="text-muted-foreground mt-1">
          Gestiona y seguimiento de órdenes
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
          <AlertCircle className="text-destructive shrink-0" size={20} />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {orders.length === 0 && (
        <Card className="border-border/50">
          <CardContent className="flex flex-col items-center justify-center py-12 gap-3">
            <AlertCircle className="text-muted-foreground" size={32} />
            <div className="text-center">
              <p className="font-medium text-foreground">Sin órdenes</p>
              <p className="text-sm text-muted-foreground mt-1">
                No hay órdenes registradas aún
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {orders.length > 0 && (
        <div className="overflow-x-auto border border-border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold">ID</TableHead>
                <TableHead className="font-semibold">Items</TableHead>
                <TableHead className="font-semibold">Productos</TableHead>
                <TableHead className="font-semibold">Estado</TableHead>
                <TableHead className="font-semibold text-right">
                  Acciones
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => {
                const status = STATUS_LABELS[order.status] || {
                  label: "Desconocido",
                  color: "text-gray-800",
                  bgColor: "bg-gray-100",
                };
                const productNames = order.order_products
                  .map((op, idx) => op.product?.name || (op.product_id ? `Producto #${op.product_id}` : `Artículo #${idx + 1}`))
                  .join(", ");

                return (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">#{order.id}</TableCell>
                    <TableCell>{order.order_products.length}</TableCell>
                    <TableCell className="max-w-xs truncate text-sm">
                      {productNames}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${status.bgColor} ${status.color}`}>
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Select
                        value={String(order.status)}
                        onValueChange={(v) =>
                          handleStatusChange(order.id!, Number(v))
                        }
                        disabled={updatingId === order.id}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder={status.label} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Listo</SelectItem>
                          <SelectItem value="2">Cancelado</SelectItem>
                          <SelectItem value="3">En preparación</SelectItem>
                          <SelectItem value="4">Entregado</SelectItem>
                          <SelectItem value="5">Pendiente</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
