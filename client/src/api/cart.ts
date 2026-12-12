import type { Cart, CartItem } from "@/types";

/** Placeholder until the server cart routes exist. */
export async function fetchCart(): Promise<Cart> {
  return {
    items: [],
    totals: {
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      tax: 0,
      shipping: 0,
      total: 0,
    },
  };
}

export async function addCartItem(_productId: string, _quantity = 1): Promise<Cart> {
  void _productId;
  void _quantity;
  throw new Error("Cart API not implemented — wire POST /cart/items on the server.");
}

export async function updateCartItemQuantity(
  _productId: string,
  _quantity: number,
): Promise<Cart> {
  void _productId;
  void _quantity;
  throw new Error("Cart API not implemented — wire PATCH /cart/items/:id on the server.");
}

export async function removeCartItem(_productId: string): Promise<Cart> {
  void _productId;
  throw new Error("Cart API not implemented — wire DELETE /cart/items/:id on the server.");
}

export async function applyCoupon(_code: string): Promise<Cart> {
  void _code;
  throw new Error("Cart API not implemented — wire POST /cart/coupon on the server.");
}

export type { Cart, CartItem };