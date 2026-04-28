"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { startOfDay, subDays, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { format } from "date-fns";

const COLORS = ["#ff9f03", "#22c55e", "#3b82f6", "#ef4444", "#8b5cf6"];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
  }).format(value);
};

const mockProducts = [
  { id: 1, name: "Pizza Margherita", price: 450, product_type: 1 },
  { id: 2, name: "Ensalada César", price: 350, product_type: 2 },
  { id: 3, name: "Pasta Carbonara", price: 480, product_type: 1 },
  { id: 4, name: "Bruschettas", price: 280, product_type: 3 },
  { id: 5, name: "Tiramisú", price: 200, product_type: 4 },
];

const mockProductTypes = [
  { id: 1, name: "Pizza" },
  { id: 2, name: "Ensaladas" },
  { id: 3, name: "Entrada" },
  { id: 4, name: "Postre" },
];

const mockOrders = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  status: Math.floor(Math.random() * 5),
  created_at: subDays(new Date(), Math.floor(Math.random() * 30)).toISOString(),
}));

export default function AnalyticsPage() {
  const orders = mockOrders;
  const products = mockProducts;
  const productTypes = mockProductTypes;

  const today = startOfDay(new Date());

  // Revenue by day (last 30 days)
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = subDays(today, 29 - i);
    const dayOrders = orders.filter((o) =>
      isSameDay(new Date(o.created_at || ""), date)
    );
    const revenue = dayOrders.length * 500; // Estimated avg
    return {
      date: format(date, "MMM dd", { locale: es }),
      revenue: revenue,
      orders: dayOrders.length,
    };
  });

  // Top products
  const topProducts = products
    .sort((a, b) => (b.price || 0) - (a.price || 0))
    .slice(0, 5)
    .map((p) => ({
      name: p.name,
      price: p.price,
    }));

  // Products by type
  const productsByType = productTypes.map((type) => ({
    name: type.name,
    value: products.filter((p) => p.product_type === type.id).length,
  }));

  // Order summary
  const totalRevenue = orders.length * 500;
  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
  const completedOrders = orders.filter((o) => o.status === 3).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Análisis</h1>
        <p className="text-gray-400">Métricas y estadísticas del restaurante</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">
              Ingresos Totales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-[#ff9f03]">
              {formatCurrency(totalRevenue)}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {orders.length} órdenes
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">
              Valor Promedio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {formatCurrency(avgOrderValue)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Por orden</p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">
              Órdenes Completadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">
              {completedOrders}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {orders.length > 0
                ? ((completedOrders / orders.length) * 100).toFixed(1)
                : "0"}
              %
            </p>
          </CardContent>
        </Card>

        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">
              Total de Productos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {products.length}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {productTypes.length} categorías
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">
              Ingresos (Últimos 30 días)
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={last30Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "8px",
                  }}
                  formatter={(value) => formatCurrency(value as number)}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#ff9f03"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Products by Type */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">Distribución de Productos</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productsByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {productsByType.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">Productos Más Caros</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "8px",
                  }}
                  formatter={(value) => formatCurrency(value as number)}
                />
                <Bar
                  dataKey="price"
                  fill="#ff9f03"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Orders by Status */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">Órdenes por Estado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded">
                <span className="text-gray-400">Pendiente</span>
                <span className="font-bold text-amber-400">
                  {orders.filter((o) => o.status === 0).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded">
                <span className="text-gray-400">En preparación</span>
                <span className="font-bold text-blue-400">
                  {orders.filter((o) => o.status === 1).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded">
                <span className="text-gray-400">Listo</span>
                <span className="font-bold text-green-400">
                  {orders.filter((o) => o.status === 2).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded">
                <span className="text-gray-400">Entregado</span>
                <span className="font-bold text-slate-400">
                  {orders.filter((o) => o.status === 3).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded">
                <span className="text-gray-400">Cancelado</span>
                <span className="font-bold text-red-400">
                  {orders.filter((o) => o.status === 4).length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
