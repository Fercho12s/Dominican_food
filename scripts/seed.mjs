/**
 * Seed script — inserta tipos de producto y platos en Aureon Restaurant API
 * Uso: node scripts/seed.mjs <email> <password>
 * Ejemplo: node scripts/seed.mjs admin@aureon.com mipassword123
 */

const BASE_URL = "https://aureon-restaurant-api.vercel.app";

// ─── Credenciales desde argumentos ───────────────────────────────────────────
const [, , EMAIL, PASSWORD] = process.argv;
if (!EMAIL || !PASSWORD) {
  console.error("Uso: node scripts/seed.mjs <email> <password>");
  process.exit(1);
}

// ─── Helper fetch con Bearer ──────────────────────────────────────────────────
async function api(path, method = "GET", body = null, token = null) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`${method} ${path} → ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

// ─── Tipos de producto (categorías del frontend) ──────────────────────────────
const PRODUCT_TYPES = [
  "Carnes",
  "Pizza",
  "Pollo",
  "Sandwich",
  "Pescado",
  "Ensalada",
  "Postres",
  "Ofertas",
];

// ─── Platos (6 imágenes reales) ───────────────────────────────────────────────
// image_url usa /dishes/ → Next.js los sirve desde public/dishes/
const PRODUCTS = [
  {
    name: "Bistec con Papas",
    description:
      "Tierno bistec de res marinado en sazón dominicano, servido con papas al horno doradas y aceitunas verdes. Un clásico de la cocina criolla.",
    price: 4.5,
    tax: 0.0,
    stock: 30,
    image_url: "/dishes/bistec-papas.png",
    type_name: "Carnes",
    ingredients: ["Bistec de res", "Papas", "Aceitunas", "Sazón", "Ajo", "Orégano", "Sal"],
  },
  {
    name: "Chuleta a la Parrilla",
    description:
      "Jugosa chuleta de res a la parrilla con suave puré de maíz dulce y tomates cherry salteados. Sabor ahumado con toque caribeño.",
    price: 6.5,
    tax: 0.0,
    stock: 25,
    image_url: "/dishes/chuleta-parrilla.png",
    type_name: "Carnes",
    ingredients: ["Chuleta de res", "Maíz", "Tomates cherry", "Mantequilla", "Ajo", "Pimienta negra"],
  },
  {
    name: "Lomo al Punto",
    description:
      "Lomo de res término medio, con papas rústicas doradas al horno y hierbas frescas de romero. Corte premium con mantequilla de ajo.",
    price: 7.5,
    tax: 0.0,
    stock: 20,
    image_url: "/dishes/lomo-al-punto.png",
    type_name: "Carnes",
    ingredients: ["Lomo de res", "Papas rústicas", "Romero fresco", "Mantequilla", "Ajo", "Sal de mar"],
  },
  {
    name: "Filete con Vegetales",
    description:
      "Filete de res a la parrilla con cremoso puré de papa y vegetales salteados al wok: brócoli, pimientos y cebolla caramelizada.",
    price: 5.5,
    tax: 0.0,
    stock: 25,
    image_url: "/dishes/filete-vegetales.png",
    type_name: "Carnes",
    ingredients: ["Filete de res", "Papa", "Crema de leche", "Brócoli", "Pimiento rojo", "Cebolla", "Aceite de oliva"],
  },
  {
    name: "Pechuga a la Parrilla",
    description:
      "Pechuga de pollo a la parrilla marinada en especias criollas, acompañada de papas fritas crujientes y ensalada fresca con aderezo de limón.",
    price: 4.0,
    tax: 0.0,
    stock: 35,
    image_url: "/dishes/pechuga-parrilla.png",
    type_name: "Pollo",
    ingredients: ["Pechuga de pollo", "Papas", "Lechuga", "Tomate", "Limón", "Sazón dominicano", "Aceite"],
  },
  {
    name: "Pinchos Dominicanos",
    description:
      "Auténticos pinchos de carne criolla al carbón, servidos con arroz blanco, habichuelas rojas, tostones crujientes y la clásica salsa dominicana.",
    price: 5.0,
    tax: 0.0,
    stock: 30,
    image_url: "/dishes/pinchos-dominicanos.png",
    type_name: "Carnes",
    ingredients: ["Carne de res", "Arroz blanco", "Habichuelas rojas", "Plátano verde", "Sazón", "Ajo", "Orégano"],
  },
];

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log("🔐 Autenticando...");
  const auth = await api("/auth/log_in", "POST", { email: EMAIL, password: PASSWORD });
  if (!auth.success || !auth.token) {
    throw new Error("Login fallido: " + JSON.stringify(auth));
  }
  const token = auth.token;
  console.log("✅ Autenticado\n");

  // 1. Insertar tipos de producto
  console.log("📂 Insertando tipos de producto...");
  const typeMap = {};
  for (const typeName of PRODUCT_TYPES) {
    try {
      const created = await api("/products/types", "POST", { name: typeName }, token);
      typeMap[typeName] = created.id;
      console.log(`  ✅ Tipo creado: "${typeName}" → id ${created.id}`);
    } catch (err) {
      console.warn(`  ⚠️  Tipo "${typeName}" ya existe o error: ${err.message}`);
    }
  }

  // Si algunos tipos ya existían, buscar sus IDs actuales
  // (no hay GET /products/types, así que confiamos en el orden de inserción)
  console.log();

  // 2. Insertar productos
  console.log("🍽️  Insertando platos...");
  for (const product of PRODUCTS) {
    const typeId = typeMap[product.type_name];
    if (!typeId) {
      console.warn(`  ⚠️  No se encontró id para tipo "${product.type_name}", insertando sin tipo`);
    }
    try {
      const created = await api(
        "/products/",
        "POST",
        {
          name: product.name,
          description: product.description,
          price: product.price,
          tax: product.tax,
          stock: product.stock,
          image_url: product.image_url,
          product_type: typeId ?? null,
        },
        token
      );
      console.log(`  ✅ Plato creado: "${created.name}" → id ${created.id}`);
    } catch (err) {
      console.error(`  ❌ Error creando "${product.name}": ${err.message}`);
    }
  }

  console.log("\n🎉 Seed completado.");
}

main().catch((err) => {
  console.error("❌ Error fatal:", err.message);
  process.exit(1);
});
