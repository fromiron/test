const stock = new Map([['mug', 10]]);

export const stockOf = (sku) => stock.get(sku);

export function placeOrder(sku, quantity) {
  stock.set(sku, stock.get(sku) - quantity);
  return { sku, quantity, status: 'placed' };
}

export function cancelOrder(order) {
  stock.set(order.sku, stock.get(order.sku) - order.quantity);
  return { ...order, status: 'cancelled' };
}
