// app/nosotros/page.tsx
import Login from "./_components/login"; // Importamos con mayúscula

export default function login() {
  return (
    <main className="min-h-screen bg-white">
      {/* El componente Login ya maneja su propio centrado y fondo */}
      <Login />
    </main>
  );
} 