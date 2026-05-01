// app/pedido/page.tsx
import Comida from "./_components/comida"; // <--- Asegúrate que 'comida' esté en minúscula aquí

export default function Pedido() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* El componente se usa con Mayúscula, pero el archivo se importa en minúscula */}
        <Comida />
      </main>
    </div>
  );
}