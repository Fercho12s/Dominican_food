const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://aureon-restaurant-api.vercel.app";

// ─── Token storage ────────────────────────────────────────────────────────────
export const getToken = (): string | null =>
  typeof window !== "undefined" ? localStorage.getItem("aureon_token") : null;

export const getRefreshToken = (): string | null =>
  typeof window !== "undefined"
    ? localStorage.getItem("aureon_refresh_token")
    : null;

export const setTokens = (token: string, refreshToken: string): void => {
  localStorage.setItem("aureon_token", token);
  localStorage.setItem("aureon_refresh_token", refreshToken);
};

export const clearTokens = (): void => {
  localStorage.removeItem("aureon_token");
  localStorage.removeItem("aureon_refresh_token");
};

// ─── API types ────────────────────────────────────────────────────────────────
export interface LoginResponse {
  token: string | null;
  refresh_token: string | null;
  expires_in: number | null;
  expires_at: number | null;
  success: boolean;
}

export interface UserModel {
  id: string;
  email: string | null;
  role: number | null;
}

export interface ApiProduct {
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
}

export interface ApiOrder {
  id: number | null;
  user_id: number;
  status: number;
  created_at: string | null;
}

export interface ApiOrderWithProducts extends ApiOrder {
  order_products: Record<string, unknown>[];
}

export interface CreateOrderResponse {
  message: string;
  order: ApiOrder | null;
}

// ─── HTTP client ──────────────────────────────────────────────────────────────
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let res = await fetch(`${BASE_URL}${path}`, { ...init, headers });

  // Auto-refresh on 401
  if (res.status === 401) {
    const rt = getRefreshToken();
    if (rt) {
      const rr = await fetch(`${BASE_URL}/auth/refresh_token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: rt }),
      });
      if (rr.ok) {
        const rd: LoginResponse = await rr.json();
        if (rd.token) {
          setTokens(rd.token, rd.refresh_token ?? "");
          headers["Authorization"] = `Bearer ${rd.token}`;
          res = await fetch(`${BASE_URL}${path}`, { ...init, headers });
        }
      }
    }
    if (res.status === 401) {
      clearTokens();
      throw new Error("Sesión expirada, inicia sesión de nuevo");
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = Array.isArray(err.detail)
      ? err.detail.map((e: { msg: string }) => e.msg).join(", ")
      : (err.detail as string) ?? `Error ${res.status}`;
    throw new Error(msg);
  }

  return res.json() as Promise<T>;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (email: string, password: string) =>
    request<LoginResponse>("/auth/log_in", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string) =>
    request<LoginResponse>("/auth/sign_up", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  refresh: (refreshToken: string) =>
    request<LoginResponse>("/auth/refresh_token", {
      method: "POST",
      body: JSON.stringify({ refresh_token: refreshToken }),
    }),

  getUsers: () => request<UserModel[]>("/auth/users"),
};

// ─── Ingredients (static map mirroring DB — IDs inserted 2026-04-16) ──────────
export interface ApiIngredient {
  id: number;
  name: string;
}

const PRODUCT_INGREDIENTS: Record<number, string[]> = {
  1: ["Bistec de res", "Papas al horno", "Aceitunas verdes", "Ajo", "Sal y pimienta", "Sazon dominicano"],
  2: ["Chuleta de res", "Pure de maiz", "Tomates cherry", "Especias criollas", "Sal y pimienta", "Aceite de oliva"],
  3: ["Lomo de res", "Papas rusticas", "Romero fresco", "Mantequilla de ajo", "Sal y pimienta", "Hierbas frescas"],
  4: ["Filete de res", "Pure de papa", "Brocoli", "Pimientos", "Cebolla caramelizada", "Sal y pimienta"],
  5: ["Pechuga de pollo", "Especias criollas", "Papas fritas", "Ensalada fresca", "Aderezo de limon", "Sal y pimienta"],
  6: ["Carne criolla", "Arroz blanco", "Habichuelas rojas", "Tostones", "Salsa dominicana", "Especias criollas"],
};

export function getProductIngredients(productId: number): string[] {
  return PRODUCT_INGREDIENTS[productId] ?? [];
}

// ─── Products ─────────────────────────────────────────────────────────────────
export const productsAPI = {
  getAll: () => request<ApiProduct[]>("/products/"),
};

// ─── Orders ───────────────────────────────────────────────────────────────────
export const ordersAPI = {
  create: (userId: number, productIds: number[]) =>
    request<CreateOrderResponse>("/orders/", {
      method: "POST",
      body: JSON.stringify({ user_id: userId, product_ids: productIds }),
    }),

  getAll: () => request<ApiOrderWithProducts[]>("/orders/"),
};
