// app/home/page.tsx
import Inicio from "./home/_components/Inicio";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600">
      <main>
        {/* La "I" debe ser mayúscula aquí */}
        <Inicio />
      </main>
    </div>
  );
}
  