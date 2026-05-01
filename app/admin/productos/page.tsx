"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  productsAPI,
  productTypesAPI,
  extractIngredientsFromProducts,
  ApiProduct,
  ApiProductType,
  ApiIngredient,
  CreateProductPayload,
} from "@/lib/api";
import {
  Loader2,
  Plus,
  Trash2,
  Edit2,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

export default function MenuPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [types, setTypes] = useState<ApiProductType[]>([]);
  const [ingredients, setIngredients] = useState<ApiIngredient[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteAlert, setDeleteAlert] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedIngredients, setSelectedIngredients] = useState<number[]>([]);

  const [formData, setFormData] = useState<CreateProductPayload>({
    name: "",
    price: 0,
    stock: 0,
    product_type: 0,
    image_url: "",
    description: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, []);

  const loadData = async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      const [productsData, typesData] = await Promise.all([
        productsAPI.getAll(),
        productTypesAPI.getAll(),
      ]);

      if (!signal?.aborted) {
        setProducts(productsData);
        setTypes(typesData);
        // Extract unique ingredients from products
        setIngredients(extractIngredientsFromProducts(productsData));
      }
    } catch (err) {
      if (!signal?.aborted) {
        setError(err instanceof Error ? err.message : "Error al cargar datos");
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType =
        filterType === null || p.product_type === Number(filterType);
      return matchesSearch && matchesType;
    });
  }, [products, searchTerm, filterType]);

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("El nombre del producto es requerido");
      return;
    }
    if (!formData.product_type) {
      toast.error("Debe seleccionar una categoría");
      return;
    }
    if (formData.price <= 0) {
      toast.error("El precio debe ser mayor a 0");
      return;
    }

    try {
      // Crear payload CON INGREDIENTES
      const dataToSave: CreateProductPayload = {
        ...formData,
        ingredients: selectedIngredients,
      };

      if (editingId) {
        await productsAPI.update(editingId, dataToSave);
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? { ...p, ...dataToSave, id: p.id }
              : p
          )
        );
        toast.success("✅ Producto actualizado correctamente");
      } else {
        const newProduct = await productsAPI.create(dataToSave);
        setProducts((prev) => [...prev, newProduct]);
        toast.success("✅ Producto creado correctamente");
      }

      setDialogOpen(false);
      resetForm();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Error al guardar";
      if (errorMsg.includes("500")) {
        toast.error("Error del servidor", {
          description: "El servidor rechazó la solicitud. Intenta con menos información o verifica los datos."
        });
      } else {
        toast.error("Error al guardar", {
          description: errorMsg
        });
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await productsAPI.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Producto eliminado");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al eliminar");
    }
    setDeleteAlert(null);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: 0,
      stock: 0,
      product_type: 0,
      image_url: "",
      description: "",
    });
    setEditingId(null);
    setPreviewUrl(null);
    setSelectedIngredients([]);
  };

  const handleImageUpload = async (file: File) => {
    try {
      setUploadingImage(true);
      const formDataToSend = new FormData();
      formDataToSend.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataToSend,
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Error al subir imagen");
      }

      const { url } = await res.json();
      setFormData({ ...formData, image_url: url });
      setPreviewUrl(url);
      toast.success("✅ Imagen subida. Usa la URL del campo inferior si es necesario", {
        description: `Ruta: ${url}`
      });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al subir imagen",
        {
          description: "Intenta seleccionar otra imagen o usa una URL externa"
        }
      );
    } finally {
      setUploadingImage(false);
    }
  };

  const openEdit = (product: ApiProductWithIngredients) => {
    setFormData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      product_type: product.product_type || 0,
      image_url: product.image_url || "",
      description: product.description || "",
    });

    // Cargar ingredientes del producto
    if (product.ingredients && product.ingredients.length > 0) {
      setSelectedIngredients(product.ingredients.map((ing) => ing.id || 0));
    } else {
      setSelectedIngredients([]);
    }

    setEditingId(product.id || null);
    setDialogOpen(true);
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
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona los productos del restaurante
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setDialogOpen(true);
          }}
          className="bg-[#ff9f03] hover:bg-[#ff9f03]/90 text-black"
        >
          <Plus className="mr-2" size={18} />
          Nuevo Producto
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">
              {editingId ? "Editar Producto" : "Nuevo Producto"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">
                  Nombre del Producto <span className="text-destructive">*</span>
                </Label>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="ej: Bistec con Papas"
                  className="mt-1.5"
                />
                <p className="text-xs text-muted-foreground mt-1">Nombre visible en el menú</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">
                    Precio (DOP) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: Number(e.target.value),
                      })
                    }
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    className="mt-1.5"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium">
                    Stock <span className="text-muted-foreground">(opcional)</span>
                  </Label>
                  <Input
                    type="number"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: Number(e.target.value),
                      })
                    }
                    min="0"
                    placeholder="0"
                    className="mt-1.5"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Cantidad disponible</p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">
                  Categoría <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={String(formData.product_type)}
                  onValueChange={(v) =>
                    setFormData({
                      ...formData,
                      product_type: Number(v),
                    })
                  }
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Selecciona una categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((t) => (
                      <SelectItem key={t.id} value={String(t.id)}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <Label className="text-sm font-medium">Imagen del Producto</Label>

              {(previewUrl || formData.image_url) ? (
                <div className="space-y-3">
                  <div className="relative w-full h-40 bg-muted rounded-lg overflow-hidden shadow-sm">
                    <img
                      src={previewUrl || formData.image_url || ""}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    {uploadingImage && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="text-white text-sm">Subiendo...</div>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewUrl(null);
                      setFormData({ ...formData, image_url: "" });
                    }}
                    className="text-xs text-destructive hover:underline"
                  >
                    Limpiar imagen
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (file.size > 5 * 1024 * 1024) {
                            toast.error("La imagen debe pesar menos de 5MB");
                            return;
                          }
                          const reader = new FileReader();
                          reader.onload = (e) => {
                            setPreviewUrl(e.target?.result as string);
                          };
                          reader.readAsDataURL(file);
                          handleImageUpload(file);
                        }
                      }}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                    <div className="border-2 border-dashed border-input rounded-lg p-4 text-center cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={(e) => e.currentTarget.parentElement?.querySelector('input')?.click()}>
                      {uploadingImage ? (
                        <p className="text-sm font-medium text-muted-foreground">Subiendo imagen...</p>
                      ) : (
                        <>
                          <p className="text-sm font-medium">Haz click para seleccionar</p>
                          <p className="text-xs text-muted-foreground">o arrastra una imagen aquí</p>
                        </>
                      )}
                    </div>
                  </label>
                  <p className="text-xs text-muted-foreground text-center">Máximo 5MB • JPG, PNG, WebP</p>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t">
              <Label className="text-sm font-medium">
                Descripción <span className="text-muted-foreground">(opcional)</span>
              </Label>
              <textarea
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="ej: Carne de res a la parrilla acompañada de papas fritas y ensalada..."
                className="w-full h-24 px-3 py-2 border border-input rounded-md text-sm resize-none focus:ring-2 focus:ring-[#ff9f03]/20 focus:border-[#ff9f03]"
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground">
                {formData.description?.length || 0}/200 caracteres
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t">
              <Label className="text-sm font-medium">
                Ingredientes <span className="text-muted-foreground">(opcional)</span>
              </Label>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 border border-input rounded-md">
                {ingredients.length === 0 ? (
                  <p className="text-xs text-muted-foreground col-span-2">No hay ingredientes disponibles</p>
                ) : (
                  ingredients.map((ingredient) => (
                    <label key={ingredient.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedIngredients.includes(ingredient.id || 0)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedIngredients([...selectedIngredients, ingredient.id || 0]);
                          } else {
                            setSelectedIngredients(
                              selectedIngredients.filter((id) => id !== ingredient.id)
                            );
                          }
                        }}
                        className="rounded border-input cursor-pointer"
                      />
                      <span className="text-sm">{ingredient.name}</span>
                    </label>
                  ))
                )}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                disabled={!formData.name || !formData.product_type || uploadingImage}
                className="bg-[#ff9f03] hover:bg-[#ff9f03]/90 text-black font-medium"
              >
                {editingId ? "Actualizar Producto" : "Crear Producto"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {error && (
        <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 flex gap-3">
          <AlertCircle className="text-destructive shrink-0" size={20} />
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Buscar por nombre o descripción..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="sm:flex-1"
        />
        <Select
          value={filterType || ""}
          onValueChange={(v) => setFilterType(v || null)}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filtrar por tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Todos los tipos</SelectItem>
            {types.map((t) => (
              <SelectItem key={t.id} value={String(t.id)}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Grid de productos */}
      {filteredProducts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground text-center">
              No hay productos que coincidan con los filtros
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              {product.image_url && (
                <div className="relative h-40 w-full bg-secondary overflow-hidden">
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-base truncate">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 mt-1">
                      {product.description}
                    </CardDescription>
                  </div>
                  {product.stock < 10 && (
                    <Badge variant="destructive">Bajo</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#ff9f03]">
                    RD$ {product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Stock: {product.stock}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => openEdit(product)}
                  >
                    <Edit2 size={16} className="mr-1" />
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1"
                    onClick={() => setDeleteAlert(product.id!)}
                  >
                    <Trash2 size={16} className="mr-1" />
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Alert Dialog para confirmar eliminación */}
      <AlertDialog
        open={deleteAlert !== null}
        onOpenChange={(open) => !open && setDeleteAlert(null)}
      >
        <AlertDialogContent>
          <AlertDialogTitle>¿Eliminar producto?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción no se puede deshacer. El producto será eliminado
            permanentemente.
          </AlertDialogDescription>
          <div className="flex gap-2 justify-end">
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteAlert && handleDelete(deleteAlert)}
              className="bg-destructive hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
