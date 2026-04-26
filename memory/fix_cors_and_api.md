---
name: CORS Proxy Fix
description: Solución para problema de CORS bloqueando API calls desde el navegador
type: project
---

# CORS y API Proxy Fix - 2026-04-26

## Problema
Las requests desde el navegador (cliente) a `https://aureon-restaurant-api.vercel.app` eran bloqueadas por CORS policy. El servidor no tiene configurado los headers necesarios para aceptar requests cross-origin desde `localhost:3000`.

## Solución Implementada

### 1. Crear Proxy en Next.js (`app/api/route.ts`)
- Route handler dinámico que intercepta todas las requests a `/api/*`
- Reenvía requests al backend externo: `https://aureon-restaurant-api.vercel.app`
- Preserva headers de autenticación (Authorization)
- Maneja GET y POST requests
- Retorna respuestas del backend como JSON

### 2. Actualizar Base URL (`lib/api.ts`)
- En el cliente (navegador): usa `/api` como base
- En el servidor: usa la API externa directa
- Cambio: `const BASE_URL = typeof window !== "undefined" ? "/api" : "https://..."`

## Cómo Funciona
```
Cliente                    Next.js Server              Backend API
  |                             |                           |
  +--GET /api/products/* ----> |--GET https://api/...----> |
  |                             |                           |
  |<-- JSON Response --------- <--JSON Response ---------- |
```

## Por Qué Funciona
- CORS solo bloquea requests **browser-to-server**
- Requests **server-to-server** no tienen restricciones CORS
- El navegador hace request a su propio servidor (same-origin) ✓
- Next.js server hace request al backend ✓

## Resultado
✅ No más errores CORS
✅ API calls ahora funcionan desde localhost
✅ En producción, el proxy reenvía correctamente
