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
import { productTypesAPI, ApiProductType } from "@/lib/api";
import { Loader2, Plus, Edit2, Trash2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function TiposPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [types, setTypes] = useState<ApiProductType[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteAlert, setDeleteAlert] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    loadTypes();
    return () => controller.abort();
  }, []);

  const loadTypes = async () => {
    try {
      setLoading(true);
      const data = await productTypesAPI.getAll();
      setTypes(data);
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
        await productTypesAPI.update(editingId, name);
        setTypes((prev) =>
          prev.map((t) => (t.id === editingId ? { ...t, name } : t))
        );
        toast.success("Tipo actualizado");
      } else {
        const newType = await productTypesAPI.create(name);
        setTypes((prev) => [...prev, newType]);
        toast.success("Tipo creado");
      }

      setDialogOpen(false);
      resetForm();
    } catch (err) {
      let errorMsg = "Error al guardar";
      if (err instanceof Error) {
        if (err.message.includes("401")) {
          errorMsg = "No autorizado - verifica tu sesión";
        } else if (err.message.includes("500")) {
          errorMsg = "Error del servidor - intenta más tarde";
        } else {
          errorMsg = err.message;
        }
      }
      toast.error(errorMsg);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await productTypesAPI.delete(id);
      setTypes((prev) => prev.filter((t) => t.id !== id));
      toast.success("Tipo eliminado");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al eliminar");
    }
    setDeleteAlert(null);
  };

  const resetForm = () => {
    setName("");
    setEditingId(null);
  };

  const openEdit = (type: ApiProductType) => {
    setName(type.name);
    setEditingId(type.id);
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
          <h1 className="text-3xl font-bold tracking-tight">
            Tipos de Producto
          </h1>
          <p className="text-muted-foreground mt-1">
            Gestiona las categorías de productos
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
          Nuevo Tipo
        </Button>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Editar Tipo" : "Nuevo Tipo"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nombre *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre del tipo"
                autoFocus
                className="mt-1.5"
              />
              <p className="text-xs text-muted-foreground mt-1">Usada para agrupar productos</p>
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
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {types.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground text-center">
              No hay tipos de productos
            </p>
          </CardContent>
        </Card>
      ) : (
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
              {types.map((type) => (
                <TableRow key={type.id}>
                  <TableCell>{type.name}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openEdit(type)}
                    >
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeleteAlert(type.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <AlertDialog
        open={deleteAlert !== null}
        onOpenChange={(open) => !open && setDeleteAlert(null)}
      >
        <AlertDialogContent>
          <AlertDialogTitle>¿Eliminar tipo?</AlertDialogTitle>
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
