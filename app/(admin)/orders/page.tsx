"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { subDays } from "date-fns";

const statusConfig = {
  0: { label: "Pendiente", color: "bg-amber-500/20 text-amber-400" },
  1: { label: "En preparación", color: "bg-blue-500/20 text-blue-400" },
  2: { label: "Listo", color: "bg-green-500/20 text-green-400" },
  3: { label: "Entregado", color: "bg-slate-500/20 text-slate-400" },
  4: { label: "Cancelado", color: "bg-red-500/20 text-red-400" },
};

const mockOrders = Array.from({ length: 25 }, (_, i) => ({
  id: 1000 + i,
  user_id: 100 + Math.floor(Math.random() * 50),
  status: Math.floor(Math.random() * 5),
  created_at: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
}));

export default function OrdersPage() {
  const orders = mockOrders;

  const ordersWithDetails = orders.map((order) => ({
    ...order,
    status: (order.status || 0) as keyof typeof statusConfig,
  }));

  const groupedByStatus = Object.entries(statusConfig).reduce(
    (acc, [status, config]) => {
      acc[status as unknown as number] = {
        config,
        orders: ordersWithDetails.filter((o) => o.status === parseInt(status)),
      };
      return acc;
    },
    {} as Record<
      number,
      { config: (typeof statusConfig)[keyof typeof statusConfig]; orders: any[] }
    >
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Gestión de Órdenes</h1>
        <p className="text-gray-400">
          Seguimiento y administración de órdenes de clientes
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(groupedByStatus).map(([status, { config, orders }]) => (
          <Card key={status} className="bg-[#0f0f0f] border-[#2a2a2a]">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-gray-400">
                {config.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{orders.length}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Orders by Status */}
      <div className="space-y-6">
        {Object.entries(groupedByStatus).map(([status, { config, orders }]) => (
          <Card
            key={status}
            className="bg-[#0f0f0f] border-[#2a2a2a]"
          >
            <CardHeader>
              <CardTitle className="text-white">{config.label}</CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length > 0 ? (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg hover:border-[#ff9f03]/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="font-bold text-white mb-1">
                            Orden #{order.id}
                          </p>
                          <p className="text-sm text-gray-400">
                            Usuario: {order.user_id}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {order.created_at
                              ? format(new Date(order.created_at), "PPp", {
                                  locale: es,
                                })
                              : "Sin fecha"}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge className={cn("font-mono", config.color)}>
                            {config.label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-6">
                  No hay órdenes en este estado
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
