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
  ingredientsAPI,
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

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteAlert, setDeleteAlert] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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
    if (!formData.name || !formData.product_type) {
      toast.error("Nombre y tipo son requeridos");
      return;
    }

    try {
      if (editingId) {
        await productsAPI.update(editingId, formData);
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? { ...p, ...formData, id: p.id }
              : p
          )
        );
        toast.success("Producto actualizado");
      } else {
        const newProduct = await productsAPI.create(formData);
        setProducts((prev) => [...prev, newProduct]);
        toast.success("Producto creado");
      }

      setDialogOpen(false);
      resetForm();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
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
      toast.success("Imagen subida correctamente");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al subir imagen"
      );
    } finally {
      setUploadingImage(false);
    }
  };

  const openEdit = (product: ApiProduct) => {
    setFormData({
      name: product.name,
      price: product.price,
      stock: product.stock,
      product_type: product.product_type || 0,
      image_url: product.image_url || "",
      description: product.description || "",
    });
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
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar Producto" : "Nuevo Producto"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nombre *</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Nombre del producto"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Precio (RD$) *</Label>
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
                />
              </div>
              <div>
                <Label>Stock</Label>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      stock: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            <div>
              <Label>Tipo *</Label>
              <Select
                value={String(formData.product_type)}
                onValueChange={(v) =>
                  setFormData({
                    ...formData,
                    product_type: Number(v),
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona tipo" />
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

            <div>
              <Label>Imagen del Producto</Label>
              <div className="space-y-2">
                {(previewUrl || formData.image_url) && (
                  <div className="relative w-full h-32 bg-muted rounded-md overflow-hidden">
                    <img
                      src={previewUrl || formData.image_url || ""}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex gap-2">
                  <label className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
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
                    <div className="border-2 border-dashed border-input rounded-md p-2 text-center cursor-pointer hover:bg-muted/50 transition">
                      {uploadingImage ? (
                        <p className="text-sm text-muted-foreground">Subiendo...</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          Haz click para subir imagen
                        </p>
                      )}
                    </div>
                  </label>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-xs text-muted-foreground mb-1">O pega una URL:</p>
                <Input
                  value={formData.image_url || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, image_url: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <Label>Descripción</Label>
              <textarea
                value={formData.description || ""}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Descripción del producto"
                className="w-full h-20 px-3 py-2 border border-input rounded-md text-sm"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleSave}
                className="bg-[#ff9f03] hover:bg-[#ff9f03]/90 text-black"
              >
                Guardar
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
                    RD${product.price}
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
