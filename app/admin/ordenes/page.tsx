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
import { ordersAPI, ApiOrderWithProducts } from "@/lib/api";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const statusLabels: Record<
  number,
  { label: string; color: string; bgColor: string }
> = {
  0: {
    label: "Pendiente",
    color: "text-amber-800",
    bgColor: "bg-amber-100",
  },
  1: {
    label: "En preparación",
    color: "text-blue-800",
    bgColor: "bg-blue-100",
  },
  2: { label: "Listo", color: "text-green-800", bgColor: "bg-green-100" },
  3: {
    label: "Entregado",
    color: "text-slate-800",
    bgColor: "bg-slate-100",
  },
  4: { label: "Cancelado", color: "text-red-800", bgColor: "bg-red-100" },
};

export default function OrdenesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orders, setOrders] = useState<ApiOrderWithProducts[]>([]);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await ordersAPI.getAll();
      setOrders(data);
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
      toast.success("Estado actualizado");
      await loadOrders();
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

      {orders.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground text-center">
              No hay órdenes disponibles
            </p>
          </CardContent>
        </Card>
      ) : (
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
                const status = statusLabels[order.status] || {
                  label: "Desconocido",
                  color: "text-gray-800",
                  bgColor: "bg-gray-100",
                };
                const productNames = order.order_products
                  .map((op) => op.product?.name || `Producto ${op.product_id}`)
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
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Pendiente</SelectItem>
                          <SelectItem value="1">En preparación</SelectItem>
                          <SelectItem value="2">Listo</SelectItem>
                          <SelectItem value="3">Entregado</SelectItem>
                          <SelectItem value="4">Cancelado</SelectItem>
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
