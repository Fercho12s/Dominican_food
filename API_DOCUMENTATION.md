# API Documentation - Aureon Restaurant

**API Base URL:** https://aureon-restaurant-api.vercel.app  
**API Docs:** https://aureon-restaurant-api.vercel.app/docs

---

## ⚠️ PROBLEMAS ENCONTRADOS Y SOLUCIONES

### Problema 1: HTTP Methods Incorrectos
**Descubrimiento:** El código usa PUT para actualizar recursos, pero la API usa PATCH.

**Endpoints Afectados:**
- `PUT /products/{id}` → Debe ser `PATCH /products/{id}`
- `PUT /products/types/{id}` → Debe ser `PATCH /products/types/{id}`
- `PUT /products/ingredients/{id}` → Debe ser `PATCH /products/ingredients/{id}`
- `PUT /orders/{id}` → Debe ser `PATCH /orders/{id}`

**Solución:** Cambiar todos los métodos PUT a PATCH en lib/api.ts

---

### Problema 2: CORS Error en Navegador
**Descubrimiento:** El backend API no tiene CORS configurado para localhost:3000

**Error Original:**
```
Access to fetch at 'https://aureon-restaurant-api.vercel.app/...' 
has been blocked by CORS policy
```

**Solución Implementada:** Crear proxy API en Next.js que actúa como intermediario
- Archivo: `/app/api/route.ts`
- Soporta: GET, POST, PUT, DELETE, PATCH
- BASE_URL en lib/api.ts cambia a `/api` (proxy local)
- Las solicitudes se hacen desde servidor (sin CORS)

---

### Problema 3: Respuesta 422 en Órdenes
**Descubrimiento:** Error de validación en POST /orders/ - probablemente por formato incorrecto

**Causa Probable:** 
- El orden de campos en el JSON
- Tipos de datos incorrectos
- Campos requeridos faltantes

**Solución:** Verificar que el payload sea exacto:
```json
{
  "user_id": "string",  // ⚠️ Es STRING, no number
  "product_ids": [1, 2, 3]  // Array de numbers
}
```

---

## 📋 ENDPOINTS DETALLADOS

### 🔐 Authentication

#### POST `/auth/log_in`
**Descripción:** Iniciar sesión con email/teléfono y contraseña

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** `LoginResponse`
```json
{
  "token": "jwt_token_aqui",
  "refresh_token": "refresh_token_aqui",
  "expires_in": 3600,
  "expires_at": 1714492800,
  "success": true
}
```

**Código:** 200 OK | 400 Bad Request | 401 Unauthorized

---

#### POST `/auth/sign_up`
**Descripción:** Registrar nuevo usuario

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "password": "password123"
}
```

**Response:** `LoginResponse` (igual a log_in)

**Código:** 201 Created | 400 Bad Request | 409 Conflict (email existe)

---

#### POST `/auth/refresh_token`
**Descripción:** Refrescar token expirado

**Request Body:**
```json
{
  "refresh_token": "refresh_token_aqui"
}
```

**Response:** `LoginResponse`

**Código:** 200 OK | 401 Unauthorized

---

#### GET `/auth/users`
**Descripción:** Obtener lista de usuarios (requiere autenticación)

**Headers:**
- `Authorization: Bearer {token}`

**Response:** Array de `UserModel`
```json
[
  {
    "id": "uuid_string",
    "email": "user@example.com",
    "role": 1
  }
]
```

**Código:** 200 OK | 401 Unauthorized

---

### 🍽️ Productos

#### GET `/products/`
**Descripción:** Obtener todos los productos con ingredientes

**Query Parameters:** (opcional)
- `id`: integer - filtrar por ID específico

**Response:** Array de `ProductWithIngredients`
```json
[
  {
    "id": 1,
    "name": "Arroz con Pollo",
    "price": 250.00,
    "stock": 50,
    "image_url": "https://...",
    "description": "...",
    "tax": 18.0,
    "product_type": 1,
    "created_at": "2024-01-01T10:00:00",
    "updated_at": "2024-01-01T10:00:00",
    "ingredients": [
      {"id": 1, "name": "Arroz"},
      {"id": 2, "name": "Pollo"}
    ]
  }
]
```

**Código:** 200 OK

---

#### POST `/products/`
**Descripción:** Crear nuevo producto (requiere autenticación)

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "name": "Nuevo Platillo",
  "price": 300.00,
  "stock": 100,
  "product_type": 1,
  "image_url": "https://...",
  "description": "Descripción aquí",
  "ingredients": [1, 2, 3]
}
```

**Response:** `Product`

**Código:** 201 Created | 401 Unauthorized | 422 Validation Error

---

#### PATCH `/products/{product_id}`
**⚠️ CORRECCIÓN:** No es PUT, es PATCH

**Descripción:** Actualizar producto existente

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:** (mismo formato que POST, solo campos a actualizar)

**Response:** `Product`

**Código:** 200 OK | 401 Unauthorized | 404 Not Found

---

#### DELETE `/products/{product_id}`
**Descripción:** Eliminar producto

**Headers:**
- `Authorization: Bearer {token}`

**Response:** Empty / Success message

**Código:** 204 No Content | 401 Unauthorized | 404 Not Found

---

### 🏷️ Tipos de Productos

#### GET `/products/types`
**Descripción:** Obtener todos los tipos de productos

**Response:** Array de `ProductType`
```json
[
  {"id": 1, "name": "Platos Principales"},
  {"id": 2, "name": "Bebidas"}
]
```

**Código:** 200 OK

---

#### POST `/products/types`
**Descripción:** Crear nuevo tipo (requiere autenticación)

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"name": "Postres"}
```

**Response:** `ProductType`

**Código:** 201 Created | 401 Unauthorized

---

#### PATCH `/products/types/{type_id}`
**⚠️ CORRECCIÓN:** No es PUT, es PATCH

**Descripción:** Actualizar tipo de producto

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"name": "Nuevo nombre"}
```

**Response:** `ProductType`

**Código:** 200 OK | 401 Unauthorized | 404 Not Found

---

#### DELETE `/products/types/{type_id}`
**Descripción:** Eliminar tipo de producto

**Headers:**
- `Authorization: Bearer {token}`

**Código:** 204 No Content | 401 Unauthorized | 404 Not Found

---

### 🥘 Ingredientes

#### GET `/products/ingredients`
**Descripción:** Obtener todos los ingredientes

**Headers:**
- `Authorization: Bearer {token}` (probablemente requerido)

**Response:** Array de `Ingredient`
```json
[
  {"id": 1, "name": "Arroz"},
  {"id": 2, "name": "Pollo"}
]
```

**Código:** 200 OK | 401 Unauthorized

---

#### POST `/products/ingredients`
**Descripción:** Crear nuevo ingrediente

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"name": "Nuevo ingrediente"}
```

**Response:** `Ingredient`

**Código:** 201 Created | 401 Unauthorized

---

#### PATCH `/products/ingredients/{ingredient_id}`
**⚠️ CORRECCIÓN:** No es PUT, es PATCH

**Descripción:** Actualizar ingrediente

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"name": "Nombre actualizado"}
```

**Response:** `Ingredient`

**Código:** 200 OK | 401 Unauthorized | 404 Not Found

---

#### DELETE `/products/ingredients/{ingredient_id}`
**Descripción:** Eliminar ingrediente

**Headers:**
- `Authorization: Bearer {token}`

**Código:** 204 No Content | 401 Unauthorized | 404 Not Found

---

#### POST `/products/{product_id}/ingredients`
**Descripción:** Agregar ingrediente a un producto

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"ingredient_id": 1}
```

**Código:** 201 Created | 401 Unauthorized | 404 Not Found

---

#### DELETE `/products/{product_id}/ingredients/{ingredient_id}`
**Descripción:** Remover ingrediente de un producto

**Headers:**
- `Authorization: Bearer {token}`

**Código:** 204 No Content | 401 Unauthorized | 404 Not Found

---

### 📦 Órdenes

#### GET `/orders/`
**Descripción:** Obtener todas las órdenes

**Headers:**
- `Authorization: Bearer {token}`

**Response:** Array de `OrderWithProducts`
```json
[
  {
    "id": 1,
    "user_id": "uuid_string",
    "status": 0,
    "created_at": "2024-01-01T10:00:00",
    "order_products": [
      {
        "product_id": 1,
        "quantity": 2,
        "product": {
          "name": "Arroz con Pollo",
          "price": 250.00
        }
      }
    ]
  }
]
```

**Códigos Status:**
- 0 = Pendiente
- 1 = En preparación
- 2 = Listo
- 3 = Entregado
- 4 = Cancelado

**Código:** 200 OK | 401 Unauthorized

---

#### POST `/orders/`
**Descripción:** Crear nueva orden

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{
  "user_id": "uuid_string",
  "product_ids": [1, 1, 2, 3]
}
```

**Response:** `CreateOrderResponse`
```json
{
  "message": "Order created successfully",
  "order": {
    "id": 1,
    "user_id": "uuid_string",
    "status": 0,
    "created_at": "2024-01-01T10:00:00"
  }
}
```

**Código:** 201 Created | 401 Unauthorized | 422 Validation Error

---

#### PATCH `/orders/{order_id}`
**⚠️ CORRECCIÓN:** No es PUT, es PATCH

**Descripción:** Actualizar estado de la orden

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**
```json
{"status": 1}
```

**Response:** `Order`

**Código:** 200 OK | 401 Unauthorized | 404 Not Found

---

## 🔗 Tipos de Datos

### UserModel
```typescript
{
  id: string;           // UUID
  email: string | null;
  role: number | null;
}
```

### ProductWithIngredients
```typescript
{
  id: number | null;
  name: string;
  price: number;
  image_url: string | null;
  description: string | null;
  tax: number;
  product_type: number | null;
  stock: number;
  created_at: string | null;
  updated_at: string | null;
  ingredients: Ingredient[];  // Array de ingredientes
}
```

### Ingredient
```typescript
{
  id: number;
  name: string;
}
```

### ProductType
```typescript
{
  id: number;
  name: string;
}
```

### Order
```typescript
{
  id: number | null;
  user_id: string;      // ⚠️ Es STRING
  status: number;       // 0-4
  created_at: string | null;
}
```

### OrderWithProducts
```typescript
extends Order {
  order_products: OrderProduct[];
}
```

### OrderProduct
```typescript
{
  product_id: number;
  quantity: number;
  product?: {
    name?: string;
    price?: number;
  };
}
```

---

## 🚀 Proxy API Configuration

**Archivo:** `/app/api/route.ts`

Soporta métodos: GET, POST, PUT, DELETE, PATCH

**Cómo funciona:**
1. Cliente solicita a `/api/...`
2. Proxy recibe la solicitud
3. Proxy redirige a `https://aureon-restaurant-api.vercel.app/...`
4. Pasa Authorization header si existe
5. Retorna respuesta al cliente

**BASE_URL en lib/api.ts:**
```typescript
const BASE_URL = "/api";  // Usa proxy local
```

---

## ✅ CAMBIOS REQUERIDOS

- [ ] Cambiar PUT a PATCH en lib/api.ts para:
  - `productsAPI.update()`
  - `productTypesAPI.update()`
  - `ingredientsAPI.update()`
  - `ordersAPI.updateStatus()`
  
- [ ] Verificar que todos los headers de Authorization se envíen correctamente
- [ ] Probar cada endpoint en el menú, admin y checkout después de los cambios

---

**Última actualización:** 2026-04-29
