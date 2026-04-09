// app/nosotros/page.tsx
import Registro from "./_components/registro"; // Importamos con mayúscula

export default function registro() {
  return (
    <main className="min-h-screen bg-white">
      {/* El componente Login ya maneja su propio centrado y fondo */}
      <Registro />
    </main>
  );
} 