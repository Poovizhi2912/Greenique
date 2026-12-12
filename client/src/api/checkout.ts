import type { CartItem } from "@/types";

export type DeliveryMethod = "standard" | "express";

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface CheckoutPayload {
  shipping: ShippingAddress;
  deliveryMethod: DeliveryMethod;
}

export interface CheckoutSession {
  orderId: string;
  /** Stripe Payment Element or Checkout redirect — filled in when the server exists. */
  clientSecret?: string;
  checkoutUrl?: string;
  lineItems: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

/** Placeholder until checkout + payment routes exist. */
export async function createCheckoutSession(
  _payload: CheckoutPayload,
): Promise<CheckoutSession> {
  void _payload;
  throw new Error("Checkout API not implemented — wire POST /checkout on the server.");
}

export async function fetchOrder(_orderId: string): Promise<CheckoutSession> {
  void _orderId;
  throw new Error("Orders API not implemented — wire GET /orders/:id on the server.");
}