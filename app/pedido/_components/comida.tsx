"use client";

import useSWR from "swr";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ordersAPI, type ApiOrderWithProducts } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

const STATUS_MAP: Record<number, { label: string; color: string }> = {
  0: { label: "Pendiente", color: "bg-yellow-100 text-yellow-800" },
  1: { label: "Preparando", color: "bg-blue-100 text-blue-800" },
  2: { label: "Listo", color: "bg-green-100 text-green-800" },
  3: { label: "En camino", color: "bg-purple-100 text-purple-800" },
  4: { label: "Entregado", color: "bg-gray-100 text-gray-700" },
  5: { label: "Cancelado", color: "bg-red-100 text-red-800" },
};

function getStatus(code: number) {
  return STATUS_MAP[code] ?? { label: "Desconocido", color: "bg-gray-100 text-gray-700" };
}

function formatDate(raw: string | null): string {
  if (!raw) return "Fecha desconocida";
  return new Intl.DateTimeFormat("es-DO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(raw));
}

function OrderCard({ order }: { order: ApiOrderWithProducts }) {
  const status = getStatus(order.status);
  const itemCount = order.order_products.reduce((sum, p) => sum + (p.quantity ?? 1), 0);

  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">
            Pedido #{order.id ?? "—"}
          </p>
          <p className="text-sm text-muted-foreground">{formatDate(order.created_at)}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
          {status.label}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-foreground">
          {itemCount} {itemCount === 1 ? "artículo" : "artículos"}
        </p>
        <span className="text-xs font-semibold text-primary">Ver detalles →</span>
      </div>
    </div>
  );
}

export default function Comida() {
  const { user } = useAuth();

  const { data, error, isLoading } = useSWR<ApiOrderWithProducts[]>(
    user ? ["orders", user.numericId] : null,
    () => ordersAPI.getAll(),
    { revalidateOnFocus: false }
  );

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col gap-4">
        {[1, 2, 3].map((n) => (
          <Skeleton key={n} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <p className="text-destructive mb-4">Error al cargar pedidos</p>
        <Link href="/menu" className="text-primary hover:underline text-sm">
          Volver al menú
        </Link>
      </div>
    );
  }

  const userOrders = (data ?? [])
    .filter((o) => o.user_id === user?.numericId)
    .sort((a, b) => {
      if (!a.created_at) return 1;
      if (!b.created_at) return -1;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  if (userOrders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <p className="text-5xl mb-4">🍽️</p>
        <h2 className="text-2xl font-bold text-foreground mb-2">Sin pedidos aún</h2>
        <p className="text-muted-foreground mb-6">Tu historial de pedidos aparecerá aquí.</p>
        <Link
          href="/menu"
          className="inline-block bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-full hover:bg-primary/90 transition-colors"
        >
          Ir al menú
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-black text-foreground mb-2">
        Mis <span className="text-primary">Pedidos</span>
      </h1>
      <p className="text-sm text-muted-foreground mb-8">
        Aquí puedes ver el estado de todos tus pedidos
      </p>
      <div className="flex flex-col gap-4">
        {userOrders.map((order) => (
          <OrderCard key={order.id ?? Math.random()} order={order} />
        ))}
      </div>
    </div>
  );
}