"use client";

import { useState, useEffect } from "react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  ingredientsAPI,
  ApiIngredient,
  productsAPI,
  extractIngredientsFromProducts,
} from "@/lib/api";
import { Loader2, Plus, Edit2, Trash2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function IngredientesPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<ApiIngredient[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteAlert, setDeleteAlert] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    loadIngredients();
    return () => controller.abort();
  }, []);

  const loadIngredients = async () => {
    try {
      setLoading(true);
      setError(null);
      const products = await productsAPI.getAll();
      const ingredients = extractIngredientsFromProducts(products);
      setIngredients(ingredients);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("El nombre es requerido");
      return;
    }

    try {
      if (editingId) {
        await ingredientsAPI.update(editingId, name);
        setIngredients((prev) =>
          prev.map((i) => (i.id === editingId ? { ...i, name } : i))
        );
        toast.success("Ingrediente actualizado");
      } else {
        const newIngredient = await ingredientsAPI.create(name);
        setIngredients((prev) => [...prev, newIngredient]);
        toast.success("Ingrediente creado");
      }

      setDialogOpen(false);
      resetForm();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await ingredientsAPI.delete(id);
      setIngredients((prev) => prev.filter((i) => i.id !== id));
      toast.success("Ingrediente eliminado");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al eliminar");
    }
    setDeleteAlert(null);
  };

  const resetForm = () => {
    setName("");
    setEditingId(null);
  };

  const openEdit = (ingredient: ApiIngredient) => {
    setName(ingredient.name);
    setEditingId(ingredient.id);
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
          <h1 className="text-3xl font-bold tracking-tight">Ingredientes</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona los ingredientes disponibles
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
          Nuevo Ingrediente
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar Ingrediente" : "Nuevo Ingrediente"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nombre *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre del ingrediente"
                autoFocus
                className="mt-1.5"
              />
              <p className="text-xs text-muted-foreground mt-1">Nombre único del ingrediente</p>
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
                disabled={!name.trim()}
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
          <div className="flex flex-col gap-1 flex-1">
            <p className="text-sm font-medium text-destructive">Error al cargar ingredientes</p>
            <p className="text-xs text-destructive/90">{error}</p>
            <p className="text-xs text-destructive/70 mt-2">Puedes seguir creando y editando ingredientes. Solo la carga inicial tiene problemas.</p>
          </div>
        </div>
      )}

      {ingredients.length === 0 && !error ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground text-center">
              No hay ingredientes
            </p>
          </CardContent>
        </Card>
      ) : !error && ingredients.length > 0 ? (
        <div className="border border-border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold">Nombre</TableHead>
                <TableHead className="font-semibold text-right">
                  Acciones
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ingredients.map((ing) => (
                <TableRow key={ing.id}>
                  <TableCell>{ing.name}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(ing)}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeleteAlert(ing.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}

      <AlertDialog
        open={deleteAlert !== null}
        onOpenChange={(open) => !open && setDeleteAlert(null)}
      >
        <AlertDialogContent>
          <AlertDialogTitle>¿Eliminar ingrediente?</AlertDialogTitle>
          <AlertDialogDescription>
            Esta acción no se puede deshacer.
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
