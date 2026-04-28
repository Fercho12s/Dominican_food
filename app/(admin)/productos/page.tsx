"use client";

import { useState } from "react";
import { Plus, Search, MoreVertical, Edit, Trash2, UtensilsCrossed } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Pizza Margherita",
      price: 450,
      stock: 15,
      description: "Pizza clásica con queso mozzarella",
      product_type: 1,
      image_url: "https://via.placeholder.com/400",
      ingredients: [],
    },
    {
      id: 2,
      name: "Ensalada César",
      price: 350,
      stock: 8,
      description: "Ensalada fresca con pollo a la parrilla",
      product_type: 2,
      image_url: "https://via.placeholder.com/400",
      ingredients: [],
    },
  ]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
    }).format(value);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description?.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
    toast.success("Producto eliminado");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Gestión de Menú</h1>
          <p className="text-gray-400">Administre los platos, precios e inventario</p>
        </div>
        <Button className="bg-[#ff9f03] hover:bg-[#ff9f03]/90 text-black font-medium w-fit">
          <Plus className="h-4 w-4 mr-2" /> Nuevo Producto
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Buscar platos..."
            className="pl-9 bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-gray-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            className="bg-[#0f0f0f] border-[#2a2a2a] overflow-hidden hover:border-[#ff9f03]/50 transition-colors group"
          >
            <div className="relative h-48 bg-[#1a1a1a] overflow-hidden">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8 bg-[#1a1a1a] hover:bg-[#2a2a2a]"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                    <DropdownMenuItem className="text-gray-300 hover:text-white cursor-pointer">
                      <Edit className="mr-2 h-4 w-4" /> Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-400 hover:text-red-300 cursor-pointer"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="mr-2 h-4 w-4" /> Eliminar
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              {(product.stock ?? 0) < 10 && (
                <div className="absolute bottom-2 left-2">
                  <Badge variant="destructive" className="bg-red-600">
                    Bajo stock: {product.stock}
                  </Badge>
                </div>
              )}
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="font-serif text-lg font-bold text-white">
                  {product.name}
                </h3>
                <div className="font-bold text-[#ff9f03]">
                  {formatCurrency(product.price)}
                </div>
              </div>
              <p className="text-sm text-gray-400 line-clamp-2 min-h-[40px]">
                {product.description || "Sin descripción"}
              </p>
              <div className="pt-2 flex justify-between items-center text-xs text-gray-500 border-t border-[#2a2a2a]">
                <span>Categoría</span>
                <span>Stock: {product.stock}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
