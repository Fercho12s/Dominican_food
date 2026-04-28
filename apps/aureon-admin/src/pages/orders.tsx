import { useState } from "react";
import { 
  useGetOrders, 
  useUpdateOrder, 
  useCreateOrder,
  useGetProducts,
  getGetOrdersQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, CheckCircle2, Package, XCircle, ChefHat, Plus, List, LayoutGrid } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

const STATUS_MAP: Record<number, { label: string, color: string, icon: any }> = {
  0: { label: "Pendiente", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
  1: { label: "En preparación", color: "bg-blue-100 text-blue-700 border-blue-200", icon: ChefHat },
  2: { label: "Listo", color: "bg-green-100 text-green-700 border-green-200", icon: CheckCircle2 },
  3: { label: "Entregado", color: "bg-slate-100 text-slate-700 border-slate-200", icon: Package },
  4: { label: "Cancelado", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

export default function Orders() {
  const queryClient = useQueryClient();
  const { data: orders = [], isLoading } = useGetOrders();
  const { data: products = [] } = useGetProducts();
  const updateMutation = useUpdateOrder();
  const createMutation = useCreateOrder();
  
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);

  const handleStatusChange = async (id: number | null | undefined, status: number) => {
    if (id === null || id === undefined) return;
    try {
      await updateMutation.mutateAsync({ orderId: id, data: { status } });
      queryClient.invalidateQueries({ queryKey: getGetOrdersQueryKey() });
      toast.success("Estado de orden actualizado");
    } catch (error) {
      toast.error("Error al actualizar la orden");
    }
  };

  const handleCreateOrder = async () => {
    if (selectedProductIds.length === 0) {
      toast.error("Seleccione al menos un producto");
      return;
    }
    try {
      await createMutation.mutateAsync({ 
        data: { 
          user_id: 1, // Default user
          product_ids: selectedProductIds 
        } 
      });
      queryClient.invalidateQueries({ queryKey: getGetOrdersQueryKey() });
      setIsNewOrderOpen(false);
      setSelectedProductIds([]);
      toast.success("Orden creada exitosamente");
    } catch (error) {
      toast.error("Error al crear la orden");
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-serif tracking-tight font-bold">Gestión de Órdenes</h1>
          <p className="text-muted-foreground">Monitorea el flujo de cocina en tiempo real.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center border rounded-md p-1 bg-muted">
            <Button 
              variant={viewMode === "kanban" ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => setViewMode("kanban")}
              className="h-8 px-2"
            >
              <LayoutGrid className="h-4 w-4 mr-1" /> Kanban
            </Button>
            <Button 
              variant={viewMode === "list" ? "secondary" : "ghost"} 
              size="sm" 
              onClick={() => setViewMode("list")}
              className="h-8 px-2"
            >
              <List className="h-4 w-4 mr-1" /> Lista
            </Button>
          </div>
          <Button onClick={() => setIsNewOrderOpen(true)}>
            <Plus className="h-4 w-4 mr-2" /> Nueva Orden
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-3 flex-1">
          {[1,2,3].map(i => <Skeleton key={i} className="h-full w-full" />)}
        </div>
      ) : viewMode === "kanban" ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 flex-1 overflow-x-auto min-h-[600px] pb-4">
          {[0, 1, 2, 3, 4].map((status) => (
            <div key={status} className="flex flex-col bg-muted/30 rounded-xl border border-border/50 overflow-hidden min-w-[250px]">
              <div className={cn(
                "p-3 border-b flex items-center justify-between font-bold text-xs uppercase tracking-wider",
                STATUS_MAP[status].color
              )}>
                <div className="flex items-center gap-2">
                  {(() => {
                    const Icon = STATUS_MAP[status].icon;
                    return <Icon className="h-4 w-4" />;
                  })()}
                  {STATUS_MAP[status].label}
                </div>
                <Badge variant="secondary" className="bg-background/50">
                  {orders.filter(o => o.status === status).length}
                </Badge>
              </div>
              <div className="flex-1 p-3 space-y-3 overflow-y-auto no-scrollbar">
                <AnimatePresence>
                  {orders.filter(o => o.status === status).map((order) => (
                    <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card className="flex-1 overflow-hidden">
          <div className="overflow-x-auto h-full">
            <table className="w-full text-sm">
              <thead className="bg-muted border-b">
                <tr>
                  <th className="px-4 py-3 text-left">Orden</th>
                  <th className="px-4 py-3 text-left">Items</th>
                  <th className="px-4 py-3 text-left">Fecha/Hora</th>
                  <th className="px-4 py-3 text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 font-medium">#{order.id}</td>
                    <td className="px-4 py-3">
                      <span className="text-muted-foreground">
                        {(order as any).order_products?.length || 0} productos
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {order.created_at ? format(new Date(order.created_at), "PPp", { locale: es }) : "N/A"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Select 
                        value={String(order.status)} 
                        onValueChange={(val) => handleStatusChange(order.id, parseInt(val))}
                      >
                        <SelectTrigger className={cn("w-[160px] ml-auto h-8 text-xs", order.status !== undefined && STATUS_MAP[order.status]?.color)}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(STATUS_MAP).map(([val, info]) => (
                            <SelectItem key={val} value={val}>{info.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* New Order Dialog */}
      <Dialog open={isNewOrderOpen} onOpenChange={setIsNewOrderOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Nueva Orden</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Productos</Label>
              <div className="border rounded-md p-2 max-h-[300px] overflow-y-auto space-y-1">
                {products.map(p => (
                  <div 
                    key={p.id} 
                    className={cn(
                      "flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors",
                      p.id !== null && p.id !== undefined && selectedProductIds.includes(p.id) ? "bg-primary/10 border-primary" : "hover:bg-muted"
                    )}
                    onClick={() => {
                      if (p.id === null || p.id === undefined) return;
                      if (selectedProductIds.includes(p.id)) {
                        setSelectedProductIds(selectedProductIds.filter(id => id !== p.id));
                      } else {
                        setSelectedProductIds([...selectedProductIds, p.id]);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted rounded flex items-center justify-center text-xs">
                        {p.name.charAt(0)}
                      </div>
                      <span className="text-sm">{p.name}</span>
                    </div>
                    <span className="text-xs font-bold text-primary">
                      RD${p.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewOrderOpen(false)}>Cancelar</Button>
            <Button onClick={handleCreateOrder} disabled={createMutation.isPending}>
              {createMutation.isPending ? "Creando..." : "Crear Orden"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OrderCard({ order, onStatusChange }: { order: any, onStatusChange: (id: number | null | undefined, s: number) => void }) {
  const info = STATUS_MAP[order.status] || STATUS_MAP[0];
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <Card className="shadow-sm border-l-4 overflow-hidden" style={{ borderLeftColor: `hsl(var(--primary))` }}>
        <CardContent className="p-3 space-y-2">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-tighter">#{order.id}</span>
            <span className="text-[10px] text-muted-foreground">
              {order.created_at ? format(new Date(order.created_at), "HH:mm") : ""}
            </span>
          </div>
          
          <div className="space-y-1">
            <div className="text-xs font-bold">{order.order_products?.length || 0} Items</div>
            <div className="text-[10px] text-muted-foreground line-clamp-2">
              {order.order_products?.map((p: any) => p.product_name).join(", ")}
            </div>
          </div>

          <Select 
            value={String(order.status)} 
            onValueChange={(val) => onStatusChange(order.id, parseInt(val))}
          >
            <SelectTrigger className="h-7 text-[10px] bg-background">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(STATUS_MAP).map(([val, info]) => (
                <SelectItem key={val} value={val} className="text-[10px]">{info.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
    </motion.div>
  );
}
