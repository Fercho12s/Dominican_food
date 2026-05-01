"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Mail,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const ForgotPasswordPage = () => {
  const [step, setStep] = useState<"form" | "success">("form");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);

    // Simula envío
    setTimeout(() => {
      setStep("success");
    }, 800);
  };

  const handleReset = () => {
    setStep("form");
    setEmail("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-card rounded-[2.25rem] shadow-[0_24px_60px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row overflow-hidden w-full max-w-[880px] min-h-[480px]"
      >
        {/* ── Lado Izquierdo: Branding ── */}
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
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {step === "form" ? (
                  <div className="w-[140px] h-[140px] rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail size={52} className="text-primary" strokeWidth={1} />
                  </div>
                ) : (
                  <div className="w-[140px] h-[140px] rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 size={56} className="text-primary" strokeWidth={1} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-center mt-5"
              >
                <h1 className="text-foreground text-3xl font-black tracking-tight mb-1.5">
                  {step === "form" ? "Recuperar" : "¡Enviado!"}
                </h1>
                <div className="h-[2px] w-14 bg-primary mx-auto rounded-full" />
                <p className="text-sm text-muted-foreground mt-3 max-w-[200px] mx-auto">
                  {step === "form"
                    ? "Te enviamos un correo para restablecer tu contraseña"
                    : "Revisa tu bandeja de entrada"}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
          >
            <ArrowLeft size={15} />
            Volver al login
          </Link>
        </div>

        {/* ── Lado Derecho: Formulario ── */}
        <div className="w-full lg:w-[58%] bg-foreground m-[0.7rem] rounded-[2rem] p-8 lg:p-10 flex flex-col justify-center relative shadow-inner">
          <AnimatePresence mode="wait">
            {step === "form" ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
                onSubmit={handleSubmit}
              >
                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 }}
                >
                  <label
                    htmlFor="reset-email"
                    className="block text-xs font-semibold text-white/80 mb-1.5 ml-1"
                  >
                    Correo electrónico
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                      <Mail
                        size={16}
                        className="text-white/50 group-focus-within:text-primary transition-colors"
                      />
                    </div>
                    <input
                      id="reset-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      aria-label="Correo electrónico para recuperación"
                      autoComplete="email"
                      required
                      className="w-full bg-white h-[46px] pl-11 pr-4 rounded-full text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-[3px] focus:ring-primary/50 transition-all text-sm font-medium"
                    />
                  </div>
                </motion.div>

                {/* Botón enviar */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="pt-2"
                >
                  <button
                    type="submit"
                    disabled={submitted || !email}
                    className="w-full bg-white text-foreground h-[46px] rounded-full font-bold text-sm hover:bg-primary hover:text-primary-foreground active:scale-[0.97] transition-all shadow-lg shadow-black/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-foreground flex items-center justify-center"
                  >
                    {submitted ? (
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Enviando...
                      </span>
                    ) : (
                      "Enviar enlace"
                    )}
                  </button>
                </motion.div>

                {/* Nota */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="text-[11px] text-white/40 text-center leading-relaxed"
                >
                  Si no recibes el correo, revisa tu carpeta de spam o{" "}
                  <Link href="/login" className="text-primary/80 hover:text-primary hover:underline">
                    vuelve a intentarlo
                  </Link>
                </motion.p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div className="text-center">
                  <p className="text-white/70 text-sm leading-relaxed">
                    Hemos enviado un enlace de recuperación a:
                  </p>
                  <p className="text-white font-bold text-base mt-2">
                    {email}
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  <button
                    onClick={handleReset}
                    className="w-full bg-white/10 text-white/80 h-[42px] rounded-full font-semibold text-xs flex items-center justify-center gap-2 hover:bg-white/20 active:scale-[0.97] transition-all"
                  >
                    Enviar de nuevo
                  </button>
                  <Link
                    href="/login"
                    className="block w-full bg-white text-foreground h-[42px] rounded-full font-bold text-xs flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground active:scale-[0.97] transition-all text-center"
                  >
                    Ir al login
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
