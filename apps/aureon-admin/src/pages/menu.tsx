import { useState } from "react";
import { 
  useGetProducts, 
  useCreateProduct, 
  useUpdateProduct, 
  useDeleteProduct, 
  useGetProductTypes, 
  useGetIngredients,
  useAssignIngredient,
  useRemoveIngredient,
  getGetProductsQueryKey
} from "@workspace/api-client-react";
import { ProductWithIngredients, ProductInput } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Search, MoreVertical, Edit, Trash2, UtensilsCrossed, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("es-DO", { 
    style: "currency", 
    currency: "DOP" 
  }).format(value);
};

export default function Menu() {
  const queryClient = useQueryClient();
  const { data: products = [], isLoading } = useGetProducts();
  const { data: productTypes = [] } = useGetProductTypes();
  const { data: ingredients = [] } = useGetIngredients();
  
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();
  const assignIngredientMutation = useAssignIngredient();
  const removeIngredientMutation = useRemoveIngredient();

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductWithIngredients | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [formData, setFormData] = useState<ProductInput>({
    name: "",
    price: 0,
    stock: 0,
    product_type: 0,
    description: "",
    image_url: "",
    tax: 0,
  });

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description?.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || String(p.product_type) === filterType;
    return matchesSearch && matchesType;
  });

  const handleOpenForm = (product?: ProductWithIngredients) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price,
        stock: product.stock,
        product_type: product.product_type,
        description: product.description || "",
        image_url: product.image_url || "",
        tax: product.tax || 0,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        price: 0,
        stock: 0,
        product_type: productTypes[0]?.id || 0,
        description: "",
        image_url: "",
        tax: 0,
      });
    }
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingProduct && editingProduct.id !== null && editingProduct.id !== undefined) {
        await updateMutation.mutateAsync({ 
          productId: editingProduct.id, 
          data: formData 
        });
        toast.success("Producto actualizado");
      } else {
        await createMutation.mutateAsync({ data: formData });
        toast.success("Producto creado");
      }
      queryClient.invalidateQueries({ queryKey: getGetProductsQueryKey() });
      setIsFormOpen(false);
    } catch (error) {
      toast.error("Error al guardar el producto");
    }
  };

  const handleDelete = async () => {
    if (deletingId === null || deletingId === undefined) return;
    try {
      await deleteMutation.mutateAsync({ productId: deletingId });
      queryClient.invalidateQueries({ queryKey: getGetProductsQueryKey() });
      setIsDeleteOpen(false);
      toast.success("Producto eliminado");
    } catch (error) {
      toast.error("Error al eliminar el producto");
    }
  };

  const toggleIngredient = async (ingredientId: number | null | undefined) => {
    if (!editingProduct || editingProduct.id === null || editingProduct.id === undefined || ingredientId === null || ingredientId === undefined) return;
    
    const hasIngredient = editingProduct.ingredients?.some(i => i.id === ingredientId);
    
    try {
      if (hasIngredient) {
        await removeIngredientMutation.mutateAsync({ 
          productId: editingProduct.id, 
          ingredientId: ingredientId
        });
      } else {
        await assignIngredientMutation.mutateAsync({ 
          productId: editingProduct.id, 
          params: { ingredient_id: ingredientId } 
        });
      }
      queryClient.invalidateQueries({ queryKey: getGetProductsQueryKey() });
    } catch (error) {
      toast.error("Error al actualizar ingredientes");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-serif tracking-tight font-bold">Gestión de Menú</h1>
          <p className="text-muted-foreground">Administre los platos, precios e inventario.</p>
        </div>
        <Button onClick={() => handleOpenForm()}>
          <Plus className="mr-2 h-4 w-4" /> Nuevo Producto
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar platos..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Tipo de comida" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los tipos</SelectItem>
            {productTypes.map(type => (
              <SelectItem key={type.id} value={String(type.id)}>{type.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-[350px] w-full" />)}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="overflow-hidden group">
                  <div className="relative h-48 bg-muted overflow-hidden">
                    {product.image_url ? (
                      <img 
                        src={product.image_url.startsWith("/") ? `https://aureon-restaurant-api.vercel.app${product.image_url}` : product.image_url} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/400?text=Aureon")}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <UtensilsCrossed className="h-12 w-12" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="secondary" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleOpenForm(product)}>
                            <Edit className="mr-2 h-4 w-4" /> Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => {
                            if (product.id !== null && product.id !== undefined) {
                              setDeletingId(product.id);
                              setIsDeleteOpen(true);
                            }
                          }}>
                            <Trash2 className="mr-2 h-4 w-4" /> Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    {(product.stock ?? 0) < 10 && (
                      <div className="absolute bottom-2 left-2">
                        <Badge variant="destructive">Bajo stock: {product.stock}</Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-lg font-bold">{product.name}</h3>
                      <div className="font-bold text-primary">{formatCurrency(product.price)}</div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                      {product.description || "Sin descripción"}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.ingredients?.map(ing => (
                        <Badge key={ing.id} variant="secondary" className="text-[10px]">{ing.name}</Badge>
                      ))}
                    </div>
                    <div className="pt-2 flex justify-between items-center text-xs text-muted-foreground border-t">
                      <span>{productTypes.find(t => t.id === product.product_type)?.name}</span>
                      <span>Stock: {product.stock}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Product Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingProduct ? "Editar Producto" : "Nuevo Producto"}</DialogTitle>
            <DialogDescription>Completa la información del plato.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="name">Nombre</Label>
                <Input id="name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Precio (RD$)</Label>
                <Input id="price" type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">Stock</Label>
                <Input id="stock" type="number" required value={formData.stock ?? 0} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product_type">Tipo de comida</Label>
                <Select value={String(formData.product_type)} onValueChange={val => setFormData({...formData, product_type: parseInt(val)})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {productTypes.map(t => <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">URL Imagen</Label>
                <Input id="image_url" value={formData.image_url || ""} onChange={e => setFormData({...formData, image_url: e.target.value})} placeholder="/dishes/nombre.png o https://..." />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea id="description" value={formData.description || ""} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              
              {editingProduct && (
                <div className="col-span-2 space-y-2 border-t pt-4">
                  <Label>Ingredientes (clic para asignar/quitar)</Label>
                  <div className="flex flex-wrap gap-2 p-3 bg-muted rounded-md max-h-[150px] overflow-y-auto">
                    {ingredients.map(ing => (
                      <Badge 
                        key={ing.id} 
                        variant={editingProduct.ingredients?.some(i => i.id === ing.id) ? "default" : "outline"}
                        className="cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => toggleIngredient(ing.id)}
                      >
                        {ing.name}
                        { (assignIngredientMutation.isPending || removeIngredientMutation.isPending) && 
                          editingProduct.ingredients?.some(i => i.id === ing.id) === false && 
                          <Loader2 className="ml-1 h-3 w-3 animate-spin" /> 
                        }
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>Cancelar</Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                {createMutation.isPending || updateMutation.isPending ? "Guardando..." : "Guardar Producto"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Está seguro?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción eliminará el producto del menú permanentemente.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">Eliminar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
