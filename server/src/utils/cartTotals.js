export function computeTotals(items, couponCode = null) {
  const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let discount = 0;
  if (couponCode === "GREEN10") {
    discount = Math.round(subtotal * 0.1);
  }

  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * 0.18);
  const shipping = 0;
  const total = taxable + tax + shipping;

  return {
    itemCount,
    subtotal,
    discount,
    tax,
    shipping,
    total,
  };
}

export function formatCartResponse(cart) {
  return {
    items: cart.items,
    totals: computeTotals(cart.items, cart.couponCode),
  };
}