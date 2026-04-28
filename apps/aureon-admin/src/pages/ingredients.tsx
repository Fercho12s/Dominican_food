import { useState } from "react";
import { 
  useGetIngredients, 
  useCreateIngredient, 
  useUpdateIngredient, 
  useDeleteIngredient,
  getGetIngredientsQueryKey
} from "@workspace/api-client-react";
import { Ingredient } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogDescription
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
import { Plus, Edit, Trash2, Tablets } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

export default function Ingredients() {
  const queryClient = useQueryClient();
  const { data: ingredients = [], isLoading } = useGetIngredients();
  const createMutation = useCreateIngredient();
  const updateMutation = useUpdateIngredient();
  const deleteMutation = useDeleteIngredient();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<{ id: number, name: string } | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [name, setName] = useState("");

  const handleOpenDialog = (ing?: Ingredient) => {
    if (ing && ing.id !== null && ing.id !== undefined) {
      setEditingIngredient({ id: ing.id, name: ing.name });
      setName(ing.name);
    } else {
      setEditingIngredient(null);
      setName("");
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      if (editingIngredient) {
        await updateMutation.mutateAsync({ ingredientId: editingIngredient.id, data: { name } });
        toast.success("Ingrediente actualizado");
      } else {
        await createMutation.mutateAsync({ data: { name } });
        toast.success("Ingrediente creado");
      }
      queryClient.invalidateQueries({ queryKey: getGetIngredientsQueryKey() });
      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Error al guardar el ingrediente");
    }
  };

  const handleDelete = async () => {
    if (deletingId === null || deletingId === undefined) return;
    try {
      await deleteMutation.mutateAsync({ ingredientId: deletingId });
      queryClient.invalidateQueries({ queryKey: getGetIngredientsQueryKey() });
      setIsDeleteDialogOpen(false);
      toast.success("Ingrediente eliminado");
    } catch (error) {
      toast.error("Error al eliminar el ingrediente");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif tracking-tight font-bold">Ingredientes</h1>
          <p className="text-muted-foreground text-sm">Administra los ingredientes disponibles para tus platos.</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="h-4 w-4 mr-2" /> Nuevo Ingrediente
        </Button>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead className="w-[150px] text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [1, 2, 3].map(i => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-8 w-20 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : ingredients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={2} className="h-32 text-center text-muted-foreground">
                  <div className="flex flex-col items-center gap-2">
                    <Tablets className="h-8 w-8 opacity-20" />
                    No hay ingredientes registrados.
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              ingredients.map(ing => (
                <TableRow key={ing.id}>
                  <TableCell className="font-medium">{ing.name}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(ing)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => {
                        if (ing.id !== null && ing.id !== undefined) {
                          setDeletingId(ing.id);
                          setIsDeleteDialogOpen(true);
                        }
                      }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingIngredient ? "Editar Ingrediente" : "Nuevo Ingrediente"}</DialogTitle>
            <DialogDescription>Ingresa el nombre del ingrediente.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Nombre</label>
              <Input id="name" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancelar</Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Confirmar eliminación?</AlertDialogTitle>
            <AlertDialogDescription>Esta acción no se puede deshacer. Se eliminará permanentemente el ingrediente.</AlertDialogDescription>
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
