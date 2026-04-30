const BASE_URL = "/api";

// Convert UUID to consistent integer (for API compatibility with integer user_id)
export const uuidToUserId = (uuid: string): number => {
  // Hash UUID to 32-bit integer using simple checksum
  let hash = 0;
  for (let i = 0; i < uuid.length; i++) {
    const char = uuid.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash) % 2147483647; // Use positive 31-bit integer
};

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
  user_id: string;
  status: number;
  created_at: string | null;
}

export interface ApiOrderProduct {
  product_id: number;
  quantity: number;
  product?: { name?: string; price?: number };
}

export interface ApiOrderWithProducts extends ApiOrder {
  order_products: ApiOrderProduct[];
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

// ─── Ingredients ─────────────────────────────────────────────────────────────
export interface ApiIngredient {
  id: number;
  name: string;
}

export interface ApiProductWithIngredients extends ApiProduct {
  ingredients: ApiIngredient[];
}

export interface ApiProductType {
  id: number;
  name: string;
}

export interface CreateProductPayload {
  name: string;
  price: number;
  stock: number;
  product_type: number;
  image_url: string | null;
  description: string | null;
  ingredients?: number[];
}


export const ingredientsAPI = {
  getAll: () => request<ApiIngredient[]>("/products/ingredients"),

  create: (name: string) =>
    request<ApiIngredient>("/products/ingredients", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  update: (id: number, name: string) =>
    request<ApiIngredient>(`/products/ingredients/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }),

  delete: (id: number) =>
    request<void>(`/products/ingredients/${id}`, {
      method: "DELETE",
    }),
};

// ─── Products ─────────────────────────────────────────────────────────────────
export const productsAPI = {
  getAll: () => request<ApiProductWithIngredients[]>("/products/"),

  create: (data: CreateProductPayload) =>
    request<ApiProduct>("/products/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: number, data: CreateProductPayload) =>
    request<ApiProduct>(`/products/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    request<void>(`/products/${id}`, {
      method: "DELETE",
    }),
};

// ─── Product Types ────────────────────────────────────────────────────────────
export const productTypesAPI = {
  getAll: () => request<ApiProductType[]>("/products/types"),

  create: (name: string) =>
    request<ApiProductType>("/products/types", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  update: (id: number, name: string) =>
    request<ApiProductType>(`/products/types/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name }),
    }),

  delete: (id: number) =>
    request<void>(`/products/types/${id}`, {
      method: "DELETE",
    }),
};

// ─── Orders ───────────────────────────────────────────────────────────────────
export interface OrderProduct {
  product_id: number;
  quantity: number;
}

export const ordersAPI = {
  create: (userId: string, products: OrderProduct[]) =>
    request<CreateOrderResponse>("/orders", {
      method: "POST",
      body: JSON.stringify({ user_id: userId, products }),
    }),

  getAll: () => request<ApiOrderWithProducts[]>("/orders/"),

  updateStatus: (id: number, status: number) =>
    request<ApiOrder>(`/orders/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};

// ─── Utility: Extract unique ingredients from products ────────────────────────
export function extractIngredientsFromProducts(products: ApiProductWithIngredients[]): ApiIngredient[] {
  const ingredientMap = new Map<number, ApiIngredient>();

  products.forEach((product) => {
    product.ingredients.forEach((ingredient) => {
      if (!ingredientMap.has(ingredient.id)) {
        ingredientMap.set(ingredient.id, ingredient);
      }
    });
  });

  return Array.from(ingredientMap.values());
}
