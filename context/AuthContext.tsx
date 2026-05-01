"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authAPI, getToken, setTokens, clearTokens } from "@/lib/api";

export interface AuthUser {
  id: string;        // UUID del JWT (Supabase auth)
  email: string | null;
  numericId: number; // integer para la API de órdenes
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function decodeJWT(token: string): { sub: string; email?: string } | null {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

async function resolveNumericId(email: string | null): Promise<number> {
  try {
    const users = await authAPI.getUsers();
    const found = users.find((u) => u.email === email);
    if (found) {
      const parsed = parseInt(found.id);
      if (!isNaN(parsed)) return parsed;
      // Si el id es UUID, usar el índice en la lista + 1
      return users.indexOf(found) + 1;
    }
  } catch {
    // ignorar error de red
  }
  return 1;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Al montar, restaurar sesión desde localStorage
  useEffect(() => {
    const token = getToken();
    if (token) {
      const payload = decodeJWT(token);
      if (payload) {
        const email = payload.email ?? null;
        resolveNumericId(email).then((numericId) => {
          setUser({ id: payload.sub, email, numericId });
          setIsLoading(false);
        });
      } else {
        clearTokens();
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const data = await authAPI.login(email, password);
    if (!data.success || !data.token) throw new Error("Credenciales incorrectas");
    setTokens(data.token, data.refresh_token ?? "");
    const payload = decodeJWT(data.token);
    const numericId = await resolveNumericId(email);
    setUser({ id: payload?.sub ?? "", email, numericId });
  };

  const register = async (email: string, password: string) => {
    const data = await authAPI.register(email, password);
    if (!data.success || !data.token) throw new Error("Error al crear cuenta");
    setTokens(data.token, data.refresh_token ?? "");
    const payload = decodeJWT(data.token);
    const numericId = await resolveNumericId(email);
    setUser({ id: payload?.sub ?? "", email, numericId });
  };

  const logout = () => {
    clearTokens();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
