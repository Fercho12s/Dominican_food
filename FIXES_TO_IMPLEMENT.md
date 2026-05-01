# ✅ SOLUCIONES A IMPLEMENTAR

**Prioridad:** 🔴 3 Críticas + 🟡 2 Importantes  
**Tiempo estimado:** 15-20 minutos  
**Dificultad:** Fácil-Media

---

## 🔴 FIX #1: Validar registro antes de agregar al carrito

### Ubicación
**Archivo:** `context/CartContext.tsx`

### Cambio requerido
Necesita acceso al `useAuth()`, pero CartContext no puede usarlo directamente (es un Context Provider). Hay dos opciones:

#### OPCIÓN A: Validar en MenuPage (MÁS FÁCIL)
Modificar `app/menu/page.tsx` línea ~96 (donde está `handleCheckout`):

```typescript
// ANTES (línea 96):
const handleCheckout = useCallback(() => {
  setCartOpen(false);
  router.push("/checkout");
}, [setCartOpen, router]);

// DESPUÉS - AGREGAR esta función:
const handleAddToCart = useCallback((dish: Dish, removed?: Ingredient[], added?: Ingredient[]) => {
  const { user } = useAuth(); // ← Usar el hook
  if (!user) {
    toast.error("Debes iniciar sesión para agregar productos al carrito");
    router.push("/login");
    return;
  }
  addToCart(dish, removed, added);
}, [addToCart, router, user]); // ← Agregar user a dependencias

// Luego cambiar la línea 187 donde está:
// ANTES: onAdd={addToCart}
// DESPUÉS: onAdd={handleAddToCart}
```

**Cambio completo en `app/menu/page.tsx`:**

```typescript
"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { IoFastFoodOutline } from "react-icons/io5";
import { useAuth } from "@/context/AuthContext"; // ← AGREGAR ESTA LÍNEA
import SearchBar from "./_components/SearchBar";
// ... resto de imports ...

const MenuPage = () => {
  const router = useRouter();
  const { user } = useAuth(); // ← AGREGAR ESTA LÍNEA
  const { cartItems, addToCart, updateQuantity, removeItem, setCartOpen, cartOpen } =
    useCart();

  // ... código existente ...

  const handleCheckout = useCallback(() => {
    setCartOpen(false);
    router.push("/checkout");
  }, [setCartOpen, router]);

  // ✅ AGREGAR ESTA NUEVA FUNCIÓN:
  const handleAddToCart = useCallback(
    (dish: Dish, removedIngredients?: Ingredient[], addedIngredients?: Ingredient[]) => {
      if (!user) {
        toast.error("Debes iniciar sesión para agregar productos al carrito");
        router.push("/login");
        return;
      }
      addToCart(dish, removedIngredients, addedIngredients);
    },
    [addToCart, router, user]
  );

  // ... código existente ...

  return (
    <>
      <div className="min-h-screen bg-muted px-5 sm:px-8 lg:px-12 py-8">
        {/* ... código del banner ... */}
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredDishes.map((dish, index) => (
            <DishCard
              key={dish.id}
              dish={dish}
              isActive={false}
              onAdd={handleAddToCart} {/* ← CAMBIAR DE addToCart a handleAddToCart */}
              onClick={openModal}
              index={index}
            />
          ))}
        </div>

        {/* ... resto del código ... */}

        <DishModal
          dish={selectedDish}
          isOpen={isModalOpen}
          onClose={closeModal}
          allIngredients={allIngredients}
          onAdd={(dish, removed, added) => handleAddToCart(dish, removed, added)} {/* ← CAMBIAR */}
        />
      </div>

      <CartSidebar
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />
    </>
  );
};

export default MenuPage;
```

---

## 🟡 FIX #2: Guardar ingredientes al crear/editar producto

### Ubicación
**Archivo:** `app/admin/productos/page.tsx`

### Cambio requerido
Modificar la función `handleSave` (línea 122-167) para incluir ingredientes:

```typescript
// ANTES (línea 122-167):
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
    if (editingId) {
      await productsAPI.update(editingId, formData);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? { ...p, ...formData, id: p.id }
            : p
        )
      );
      toast.success("✅ Producto actualizado correctamente");
    } else {
      const newProduct = await productsAPI.create(formData);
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

// DESPUÉS (REEMPLAZAR TODO CON ESTO):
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
    // ✅ CREAR PAYLOAD CON INGREDIENTES
    const dataToSave: CreateProductPayload = {
      ...formData,
      ingredients: selectedIngredients, // ← AGREGAR ESTA LÍNEA
    };

    if (editingId) {
      await productsAPI.update(editingId, dataToSave); // ← USAR dataToSave
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? { ...p, ...dataToSave, id: p.id } // ← CAMBIAR formData por dataToSave
            : p
        )
      );
      toast.success("✅ Producto actualizado correctamente");
    } else {
      const newProduct = await productsAPI.create(dataToSave); // ← USAR dataToSave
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
```

---

## 🟡 FIX #3: Cargar ingredientes al editar producto

### Ubicación
**Archivo:** `app/admin/productos/page.tsx` línea 228-239

### Cambio requerido
Modificar la función `openEdit`:

```typescript
// ANTES (línea 228-239):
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

// DESPUÉS (REEMPLAZAR CON ESTO):
const openEdit = (product: ApiProductWithIngredients) => { // ← CAMBIAR TIPO
  setFormData({
    name: product.name,
    price: product.price,
    stock: product.stock,
    product_type: product.product_type || 0,
    image_url: product.image_url || "",
    description: product.description || "",
  });
  
  // ✅ CARGAR INGREDIENTES (AGREGAR ESTAS LÍNEAS)
  if (product.ingredients && product.ingredients.length > 0) {
    setSelectedIngredients(product.ingredients.map((ing) => ing.id || 0));
  } else {
    setSelectedIngredients([]);
  }
  
  setEditingId(product.id || null);
  setDialogOpen(true);
};
```

---

## ❓ FIX #4: Verificar DELETE de productos

### Ubicación
**Archivo:** `app/admin/productos/page.tsx` línea 169-178

### Status Actual
El código **YA EXISTE** y parece correcto. Solo necesita verificación en navegador.

### Cómo verificar
1. Abre DevTools: F12 > Network tab
2. Intenta eliminar un producto
3. Busca la request: `DELETE /api/products/{id}`
4. Verifica:
   - ✅ Status 200 = Funciona correctamente
   - ❌ Status 404 = Producto no existe
   - ❌ Status 500 = Error del servidor
   - ❌ Status 401 = No autenticado

### Si no funciona
Verifica en consola (F12 > Console):
```javascript
// Ver si hay error
console.error() // ¿Hay errores de red?

// Ver request headers
// Network > DELETE request > Headers
// ¿Tiene Authorization: Bearer TOKEN?
```

### Posible fix si backend rechaza
Si el backend requiere autenticación pero el header no se envía, necesitarás verificar que:
1. Token está en localStorage
2. Proxy API forwarding el header (ya está en línea 220 de route.ts)

---

## 📋 RESUMEN DE CAMBIOS

| Fix | Archivo | Línea | Cambios | Prioridad |
|---|---|---|---|---|
| #1 | `app/menu/page.tsx` | 5, 26, 96-108, 187, 218 | Agregar `useAuth`, `handleAddToCart` | 🔴 CRÍTICA |
| #2 | `app/admin/productos/page.tsx` | 122-167 | Incluir `selectedIngredients` en payload | 🟡 IMPORTANTE |
| #3 | `app/admin/productos/page.tsx` | 228-239 | Cargar ingredientes en `openEdit` | 🟡 IMPORTANTE |
| #4 | `app/admin/productos/page.tsx` | 169-178 | Solo verificar en navegador | ❓ VERIFICAR |

---

## 🚀 ORDEN DE IMPLEMENTACIÓN

### Paso 1: FIX #1 (Carrito)
- Modifica `app/menu/page.tsx`
- Prueba agregando al carrito sin estar logueado
- Verifica que redirige a login

### Paso 2: FIX #2 y #3 (Ingredientes)
- Modifica `app/admin/productos/page.tsx`
- Crea nuevo producto con ingredientes seleccionados
- Verifica que ingredientes se guardan
- Edita producto y verifica que ingredientes aparecen seleccionados

### Paso 3: FIX #4 (DELETE)
- En navegador, intenta eliminar un producto
- Verifica en F12 > Network que request es DELETE y status es 200
- Si falla, investigar logs del backend

---

## ✅ CHECKLIST DE TESTING DESPUÉS DE FIXES

- [ ] Usuario intenta agregar al carrito sin login → Redirige a login
- [ ] Usuario logueado puede agregar al carrito → Funciona
- [ ] Admin crea producto con ingredientes → Se guardan
- [ ] Admin edita producto → Ingredientes aparecen seleccionados
- [ ] Admin elimina producto → Desaparece de la lista
- [ ] Stock se actualiza al crear orden
- [ ] Estados de orden se pueden cambiar

---

## 🔗 REFERENCIAS

- API Types: `lib/api.ts`
- Auth Context: `context/AuthContext.tsx`
- Cart Context: `context/CartContext.tsx`
- Menu Page: `app/menu/page.tsx`
- Admin Products: `app/admin/productos/page.tsx`

