// app/nosotros/page.tsx
import Personas from "./_components/personas"; // Importación corregida a minúsculas

export default function Nosotros() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Usamos el componente Personas que contiene el diseño de 'nosotros' */}
        <Personas />
      </main>
    </div>
  );
} 