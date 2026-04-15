"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ChefHat,
  MapPin,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const AuthPage = () => {
  const router = useRouter();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleMode = () => {
    setMode((prev) => (prev === "login" ? "register" : "login"));
    setShowPassword(false);
    setShowConfirmPassword(false);
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Completa todos los campos");
      return;
    }
    if (mode === "register" && password !== confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    if (password.length < 6) {
      toast.error("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    try {
      setLoading(true);
      if (mode === "login") {
        await login(email, password);
        toast.success("¡Bienvenido de vuelta!");
      } else {
        await register(email, password);
        toast.success("¡Cuenta creada! Bienvenido a Aureon");
      }
      router.push("/menu");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-card rounded-[2.25rem] shadow-[0_24px_60px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row overflow-hidden w-full max-w-[880px] min-h-[540px]"
      >
        {/* ── Branding ── */}
        <div className="w-full lg:w-[42%] p-10 lg:p-12 flex flex-col justify-between relative bg-card">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <ChefHat size={18} className="text-primary-foreground" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-foreground leading-none">
                Aureon
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground leading-none mt-0.5">
                Restaurant
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center flex-grow py-6">
            <motion.div
              key={mode}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative mb-6"
            >
              <div className="w-[140px] h-[140px] rounded-full bg-primary/10 flex items-center justify-center">
                <ChefHat size={56} className="text-primary" strokeWidth={1} />
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <h1 className="text-foreground text-3xl font-black tracking-tight mb-1.5">
                  {mode === "login" ? "Bienvenido" : "Únete a nosotros"}
                </h1>
                <div className="h-[2px] w-14 bg-primary mx-auto rounded-full" />
                <p className="text-sm text-muted-foreground mt-3 max-w-[200px] mx-auto">
                  {mode === "login"
                    ? "Inicia sesión para continuar"
                    : "Crea tu cuenta y disfruta"}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin size={13} />
            <span className="text-xs font-medium">Santo Domingo, Rep. Dom.</span>
          </div>
        </div>

        {/* ── Formulario ── */}
        <div className="w-full lg:w-[58%] bg-foreground m-[0.6rem] lg:m-[0.7rem] rounded-[2rem] p-8 lg:p-10 flex flex-col justify-center relative shadow-inner">
          {/* Toggle */}
          <div className="flex bg-white/10 rounded-xl p-1 mb-7">
            <button
              type="button"
              onClick={() => mode !== "login" && toggleMode()}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
                mode === "login"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              onClick={() => mode !== "register" && toggleMode()}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 ${
                mode === "register"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              Registro
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              {/* Email */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <label htmlFor={`${mode}-email`} className="block text-xs font-semibold text-white/80 mb-1.5 ml-1">
                  Correo electrónico
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Mail size={16} className="text-white/50 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    id={`${mode}-email`}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    autoComplete="email"
                    required
                    className="w-full bg-white h-[46px] pl-11 pr-4 rounded-full text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-[3px] focus:ring-primary/50 transition-all text-sm font-medium"
                  />
                </div>
              </motion.div>

              {/* Contraseña */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <label htmlFor={`${mode}-password`} className="block text-xs font-semibold text-white/80 mb-1.5 ml-1">
                  Contraseña
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Lock size={16} className="text-white/50 group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    id={`${mode}-password`}
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    required
                    className="w-full bg-white h-[46px] pl-11 pr-11 rounded-full text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-[3px] focus:ring-primary/50 transition-all text-sm font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-4 flex items-center text-white/50 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </motion.div>

              {/* Confirmar contraseña (solo registro) */}
              {mode === "register" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13 }}>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5 ml-1">
                    Confirmar contraseña
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                      <Lock size={16} className="text-white/50 group-focus-within:text-primary transition-colors" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      required
                      className="w-full bg-white h-[46px] pl-11 pr-11 rounded-full text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-[3px] focus:ring-primary/50 transition-all text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-4 flex items-center text-white/50 hover:text-white transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Recordarme / Olvidaste (solo login) */}
              {mode === "login" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                  className="flex items-center justify-between px-1"
                >
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-none bg-white/20 text-primary focus:ring-0 transition-all" />
                    <span className="text-white/70 text-xs font-semibold group-hover:text-white/90 transition-colors">
                      Recordarme
                    </span>
                  </label>
                  <Link href="/forgot-password" className="text-primary text-xs font-bold hover:underline decoration-2 underline-offset-4">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </motion.div>
              )}

              {/* Botón submit */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-foreground h-[46px] rounded-full font-bold text-sm hover:bg-primary hover:text-primary-foreground active:scale-[0.97] transition-all shadow-lg shadow-black/20 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      {mode === "login" ? "Iniciar Sesión" : "Crear Cuenta"}
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </motion.div>

              {/* Divider */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
                className="flex items-center gap-3 py-1"
              >
                <div className="h-[1px] bg-white/15 flex-1" />
                <span className="text-white/40 text-xs font-semibold italic">o continúa con</span>
                <div className="h-[1px] bg-white/15 flex-1" />
              </motion.div>

              {/* Google (decorativo por ahora) */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <button
                  type="button"
                  className="w-full bg-white/10 text-white/90 h-[42px] rounded-full font-semibold text-xs flex items-center justify-center gap-2.5 hover:bg-white/20 active:scale-[0.97] transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>
              </motion.div>

              {/* Términos (solo registro) */}
              {mode === "register" && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-[11px] text-white/40 text-center leading-relaxed pt-1"
                >
                  Al crear una cuenta aceptas nuestros{" "}
                  <Link href="#" className="text-primary/80 hover:text-primary hover:underline">Términos</Link>{" "}
                  y{" "}
                  <Link href="#" className="text-primary/80 hover:text-primary hover:underline">Privacidad</Link>
                </motion.p>
              )}
            </motion.form>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;
