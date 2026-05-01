import { useGetOrders, useGetProducts, useGetProductTypes } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend,
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, Package, Receipt, TrendingUp } from "lucide-react";
import { useMemo } from "react";

const STATUS_LABELS = ["Pendiente", "En preparación", "Listo", "Entregado", "Cancelado"];
const STATUS_COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#64748b", "#ef4444"];

export default function Analytics() {
  const { data: orders, isLoading: loadingOrders } = useGetOrders();
  const { data: products, isLoading: loadingProducts } = useGetProducts();
  const { data: types } = useGetProductTypes();

  const stats = useMemo(() => {
    const os = orders ?? [];
    const ps = products ?? [];
    const inventoryValue = ps.reduce((s, p) => s + (p.price ?? 0) * (p.stock ?? 0), 0);
    const delivered = os.filter((o) => o.status === 3).length;

    // Orders by day (last 14)
    const byDay = new Map<string, number>();
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      byDay.set(d.toISOString().slice(0, 10), 0);
    }
    for (const o of os) {
      if (!o.created_at) continue;
      const k = new Date(o.created_at).toISOString().slice(0, 10);
      if (byDay.has(k)) byDay.set(k, (byDay.get(k) ?? 0) + 1);
    }
    const trend = Array.from(byDay.entries()).map(([date, count]) => ({ date, count }));

    // Status distribution
    const statusCounts = new Map<number, number>();
    for (const o of os) statusCounts.set(o.status, (statusCounts.get(o.status) ?? 0) + 1);
    const pieData = Array.from(statusCounts.entries()).map(([k, v]) => ({
      name: STATUS_LABELS[k] ?? `Estado ${k}`,
      value: v,
      idx: k,
    }));

    // Products by type
    const byType = new Map<string, number>();
    for (const p of ps) {
      const tn = types?.find((t) => t.id === p.product_type)?.name ?? "Sin categoría";
      byType.set(tn, (byType.get(tn) ?? 0) + 1);
    }
    const typeData = Array.from(byType.entries()).map(([name, count]) => ({ name, count }));

    return { inventoryValue, delivered, trend, pieData, typeData, ordersTotal: os.length, productsTotal: ps.length };
  }, [orders, products, types]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-serif tracking-tight font-bold">Analytics</h1>
        <p className="text-muted-foreground">Análisis del rendimiento del restaurante.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Valor de Inventario</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingProducts ? <Skeleton className="h-8 w-32" /> : (
              <div className="text-2xl font-bold">{formatCurrency(stats.inventoryValue)}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Entregadas</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingOrders ? <Skeleton className="h-8 w-16" /> : (
              <div className="text-2xl font-bold">{stats.delivered}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Totales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingOrders ? <Skeleton className="h-8 w-16" /> : (
              <div className="text-2xl font-bold">{stats.ordersTotal}</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Productos Activos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingProducts ? <Skeleton className="h-8 w-16" /> : (
              <div className="text-2xl font-bold">{stats.productsTotal}</div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-serif">Órdenes por día (14 días)</CardTitle>
            <CardDescription>Volumen de tickets diarios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.trend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOrd" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" tickFormatter={(d) => new Date(d).toLocaleDateString("es-DO", { day: "2-digit", month: "short" })} />
                  <YAxis stroke="hsl(var(--muted-foreground))" allowDecimals={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }} />
                  <Area type="monotone" dataKey="count" name="Órdenes" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorOrd)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Productos por Categoría</CardTitle>
            <CardDescription>Distribución del menú</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.typeData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" allowDecimals={false} />
                  <YAxis dataKey="name" type="category" width={100} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                  <RechartsTooltip cursor={{ fill: "hsl(var(--muted))" }} contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }} />
                  <Bar dataKey="count" name="Productos" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Estado de Órdenes</CardTitle>
            <CardDescription>Distribución por estado</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={stats.pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                    {stats.pieData.map((entry, i) => (
                      <Cell key={i} fill={STATUS_COLORS[entry.idx] ?? "#888"} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))" }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
