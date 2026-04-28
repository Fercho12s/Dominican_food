import { useState, useEffect } from "react";
import { useLocation } from "wouter";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("aureon_token");
    if (!token) {
      setIsAuthenticated(false);
      if (location !== "/login" && location !== "/signup") {
        setLocation("/login");
      }
    } else {
      setIsAuthenticated(true);
      if (location === "/login" || location === "/signup") {
        setLocation("/");
      }
    }
  }, [location, setLocation]);

  if (isAuthenticated === null) return null;

  return <>{children}</>;
}
