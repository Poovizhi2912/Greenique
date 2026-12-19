import { apiClient } from "./client";
import type { Cart, CartItem } from "@/types";

export async function fetchCart(): Promise<Cart> {
  return apiClient<Cart>("/cart");
}

export async function saveCart(items: CartItem[]): Promise<Cart> {
  return apiClient<Cart>("/cart", {
    method: "PUT",
    body: JSON.stringify({ items }),
  });
}

export async function addCartItem(item: CartItem): Promise<Cart> {
  return apiClient<Cart>("/cart/items", {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export async function updateCartItemQuantity(
  productId: string,
  quantity: number,
): Promise<Cart> {
  return apiClient<Cart>(`/cart/items/${encodeURIComponent(productId)}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export async function removeCartItem(productId: string): Promise<Cart> {
  return apiClient<Cart>(`/cart/items/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  });
}

export async function applyCoupon(code: string): Promise<Cart> {
  return apiClient<Cart>("/cart/coupon", {
    method: "POST",
    body: JSON.stringify({ code }),
  });
}

export type { Cart, CartItem };