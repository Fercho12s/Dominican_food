---
name: Aureon Restaurant API Documentation
description: Complete backend API: endpoints, models, auth flow, ingredient DB data, and integration gotchas
type: project
---

# Aureon Restaurant API

**Base URL:** https://aureon-restaurant-api.vercel.app  
**Docs:** /docs (Swagger UI, JS-rendered — use /openapi.json for raw spec)

## Auth Endpoints
- POST /auth/log_in — email+password → LoginResponse (token, refresh_token)
- POST /auth/sign_up — register new user
- POST /auth/refresh_token — refresh JWT
- GET /auth/users — list all users (no auth required)

## Products
- GET /products/ — list all products (no auth) — returns ApiProduct[]
- POST /products/ — create product (Bearer)
- PATCH /products/{id} — update product (Bearer)
- DELETE /products/{id} — delete product (Bearer)

## Ingredients
- POST /products/ingredients — create ingredient {name} → {id, name} (Bearer)
- PATCH /products/ingredients/{id} — update ingredient (Bearer)
- DELETE /products/ingredients/{id} — delete ingredient (Bearer)
- POST /products/{product_id}/ingredients?ingredient_id={id} — assign to product (Bearer, ingredient_id is QUERY param not body)
- DELETE /products/{product_id}/ingredients/{ingredient_id} — unlink (Bearer)
- **NOTE: There is NO GET endpoint for product ingredients** — data is static in frontend map

## Orders
- GET /orders/ — list all orders
- POST /orders/ — create order {user_id, product_ids[]}
- PATCH /orders/{id} — update order status

## DB State (as of 2026-04-16)
Products in DB (6 total):
- id:1 Bistec con Papas (type:1=Carnes)
- id:2 Chuleta a la Parrilla (type:1)
- id:3 Lomo al Punto (type:1)
- id:4 Filete con Vegetales (type:1)
- id:5 Pechuga a la Parrilla (type:3=Pollo)
- id:6 Pinchos Dominicanos (type:1)

Ingredients inserted and linked (2026-04-16):
- Product 1: ids 1,2,3,4,5,6 (Bistec de res, Papas al horno, Aceitunas verdes, Ajo, Sal y pimienta, Sazon dominicano)
- Product 2: ids 7,8,9,10,5,11 (Chuleta de res, Pure de maiz, Tomates cherry, Especias criollas, Sal y pimienta, Aceite de oliva)
- Product 3: ids 12,13,14,15,5,16 (Lomo de res, Papas rusticas, Romero fresco, Mantequilla de ajo, Sal y pimienta, Hierbas frescas)
- Product 4: ids 17,18,19,20,21,5 (Filete de res, Pure de papa, Brocoli, Pimientos, Cebolla caramelizada, Sal y pimienta)
- Product 5: ids 22,10,23,24,25,5 (Pechuga de pollo, Especias criollas, Papas fritas, Ensalada fresca, Aderezo de limon, Sal y pimienta)
- Product 6: ids 26,27,28,29,30,10 (Carne criolla, Arroz blanco, Habichuelas rojas, Tostones, Salsa dominicana, Especias criollas)

Frontend map mirrors this data in lib/api.ts → getProductIngredients(productId)

## Models
```typescript
ApiProduct { id, name, price, image_url, description, tax, product_type, stock, created_at, updated_at }
ApiIngredient { id, name }
CartItem { dish: Dish, quantity: number, removedIngredients?: string[] }
```

## Gotchas
- Ingredients with special chars (accents) fail POST — use plain ASCII names
- Assign ingredient uses QUERY param: ?ingredient_id=X, not request body
- No GET endpoint for product ingredients — use getProductIngredients() from lib/api.ts
- Prices in USD backend, frontend multiplies ×150 for RD$
- Token auth: Bearer in Authorization header; auto-refresh on 401 in request()

**Why:** Backend is shared with all students; only admin account (fjholguingenao@gmail.com) can create/delete ingredients and products.
**How to apply:** When adding new dishes, also update PRODUCT_INGREDIENTS map in lib/api.ts and insert ingredients to DB using the admin account.
