import { ordersAPI, productsAPI, type ApiOrderWithProducts } from "./api";

export async function enrichOrderWithProductData(
  order: ApiOrderWithProducts,
  productsData?: any[]
): Promise<ApiOrderWithProducts> {
  try {
    const products = productsData || (await productsAPI.getAll());

    const enrichedOrder = {
      ...order,
      order_products: order.order_products.map((op) => {
        // Si ya tiene product con nombre, devolver como está
        if (op.product?.name) {
          return op;
        }

        // Si no tiene product_id, intentar recuperarlo
        if (!op.product_id) {
          return op;
        }

        // Buscar producto en la lista
        const fullProduct = products.find((p) => p.id === op.product_id);
        return {
          ...op,
          product: fullProduct
            ? { name: fullProduct.name, price: fullProduct.price }
            : op.product,
        };
      }),
    };

    return enrichedOrder;
  } catch (err) {
    console.error("Error enriqueciendo orden:", err);
    return order;
  }
}

export async function getAllOrdersEnriched(): Promise<ApiOrderWithProducts[]> {
  try {
    const [ordersData, productsData] = await Promise.all([
      ordersAPI.getAll(),
      productsAPI.getAll(),
    ]);

    const enrichedPromises = ordersData.map((order) =>
      enrichOrderWithProductData(order, productsData)
    );
    return await Promise.all(enrichedPromises);
  } catch (err) {
    console.error("Error obteniendo órdenes enriquecidas:", err);
    return [];
  }
}

export function getOrdersWithMissingProducts(
  orders: ApiOrderWithProducts[]
): ApiOrderWithProducts[] {
  return orders.filter((order) =>
    order.order_products.some((op) => !op.product?.name && !op.product_id)
  );
}
