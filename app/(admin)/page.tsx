"use client";

import {
  Package,
  TrendingUp,
  Tablets,
  Utensils,
  AlertCircle,
  ClipboardList,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format, startOfDay, subDays, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
  }).format(value);
};

const KPICard = ({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
}) => (
  <Card className="bg-[#0f0f0f] border-[#2a2a2a] hover:border-[#ff9f03]/50 transition-colors">
    <CardHeader className="flex flex-row items-center justify-between pb-2">
      <CardTitle className="text-sm font-medium text-gray-400">
        {title}
      </CardTitle>
      <div className="text-[#ff9f03]">{Icon}</div>
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-bold text-white">{value}</div>
      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </CardContent>
  </Card>
);

const mockProductTypes = [
  { id: 1, name: "Pizza" },
  { id: 2, name: "Ensaladas" },
  { id: 3, name: "Entrada" },
  { id: 4, name: "Postre" },
];

const mockProducts = [
  { id: 1, name: "Pizza Margherita", price: 450, stock: 15, product_type: 1, image_url: "https://via.placeholder.com/100" },
  { id: 2, name: "Ensalada César", price: 350, stock: 8, product_type: 2, image_url: "https://via.placeholder.com/100" },
  { id: 3, name: "Pasta Carbonara", price: 480, stock: 5, product_type: 1, image_url: "https://via.placeholder.com/100" },
  { id: 4, name: "Bruschettas", price: 280, stock: 20, product_type: 3, image_url: "https://via.placeholder.com/100" },
  { id: 5, name: "Tiramisú", price: 200, stock: 12, product_type: 4, image_url: "https://via.placeholder.com/100" },
];

const mockIngredients = [
  { id: 1, name: "Tomate" },
  { id: 2, name: "Queso Mozzarella" },
  { id: 3, name: "Aceitunas" },
  { id: 4, name: "Jamón Serrano" },
  { id: 5, name: "Lechuga" },
];

const mockOrders = Array.from({ length: 20 }, (_, i) => ({
  id: 1000 + i,
  user_id: 100 + i,
  status: Math.floor(Math.random() * 5),
  created_at: subDays(new Date(), Math.floor(Math.random() * 7)).toISOString(),
}));

export default function AdminDashboard() {
  const products = mockProducts;
  const orders = mockOrders;
  const productTypes = mockProductTypes;
  const ingredients = mockIngredients;

  // KPIs
  const totalProducts = products.length;
  const totalTypes = productTypes.length;
  const totalIngredients = ingredients.length;
  const totalOrders = orders.length;

  const today = startOfDay(new Date());
  const ordersToday = orders.filter((o) =>
    isSameDay(new Date(o.created_at || ""), today)
  ).length;
  const pendingOrders = orders.filter((o) => o.status === 0).length;

  const inventoryValue = products.reduce(
    (acc, p) => acc + (p.price || 0) * (p.stock || 0),
    0
  );

  // Low stock products
  const lowStockProducts = products
    .filter((p) => (p.stock || 0) < 10)
    .slice(0, 5);

  // Chart: Orders per day (last 7 days)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(today, 6 - i);
    const count = orders.filter((o) =>
      isSameDay(new Date(o.created_at || ""), date)
    ).length;
    return {
      name: format(date, "EEE", { locale: es }),
      orders: count,
    };
  });

  // Chart: Products by type
  const productsByType = productTypes.map((type) => ({
    name: type.name,
    count: products.filter((p) => p.product_type === type.id).length,
  }));

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Bienvenido al Dashboard
        </h1>
        <p className="text-gray-400">
          Resumen de operaciones y métricas clave del restaurante
        </p>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Productos"
          value={totalProducts}
          subtitle={`${totalTypes} categorías`}
          icon={<Package className="h-5 w-5" />}
        />
        <KPICard
          title="Órdenes Hoy"
          value={ordersToday}
          subtitle={`${pendingOrders} pendientes`}
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <KPICard
          title="Ingredientes"
          value={totalIngredients}
          subtitle="En inventario"
          icon={<Tablets className="h-5 w-5" />}
        />
        <KPICard
          title="Valor Inventario"
          value={formatCurrency(inventoryValue)}
          subtitle="Suma de precio × stock"
          icon={<Utensils className="h-5 w-5" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Chart */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">Órdenes (Últimos 7 días)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={last7Days}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="#ff9f03"
                  strokeWidth={2}
                  dot={{ fill: "#ff9f03", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Products by Type */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="text-white">Productos por Categoría</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productsByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "#fff" }}
                />
                <Bar
                  dataKey="count"
                  fill="#ff9f03"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Low Stock Alert */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <AlertCircle className="h-5 w-5 text-red-500" />
              Bajo Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length > 0 ? (
              <div className="space-y-4">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#2a2a2a] hover:border-[#ff9f03]/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-[#2a2a2a] flex items-center justify-center overflow-hidden">
                        {product.image_url ? (
                          <img
                            src={
                              product.image_url.startsWith("/")
                                ? `https://aureon-restaurant-api.vercel.app${product.image_url}`
                                : product.image_url
                            }
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="h-5 w-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white">{product.name}</p>
                        <p className="text-xs text-gray-500">
                          {productTypes.find((t) => t.id === product.product_type)
                            ?.name || "Sin categoría"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-500">{product.stock}</p>
                      <p className="text-xs text-gray-500">unidades</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                ✓ Todos los productos tienen stock adecuado
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="bg-[#0f0f0f] border-[#2a2a2a]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <ClipboardList className="h-5 w-5" />
              Órdenes Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#2a2a2a] hover:border-[#ff9f03]/30 transition-colors"
                >
                  <div>
                    <p className="font-medium text-white">Orden #{order.id}</p>
                    <p className="text-xs text-gray-500">
                      {order.created_at
                        ? format(new Date(order.created_at), "PPp", {
                            locale: es,
                          })
                        : "N/A"}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                      order.status === 0
                        ? "bg-amber-500/20 text-amber-400"
                        : order.status === 1
                          ? "bg-blue-500/20 text-blue-400"
                          : order.status === 2
                            ? "bg-green-500/20 text-green-400"
                            : order.status === 3
                              ? "bg-slate-500/20 text-slate-400"
                              : "bg-red-500/20 text-red-400"
                    )}
                  >
                    {order.status === 0
                      ? "Pendiente"
                      : order.status === 1
                        ? "Preparando"
                        : order.status === 2
                          ? "Listo"
                          : order.status === 3
                            ? "Entregado"
                            : "Cancelado"}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
