export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface Cart {
  items: CartItem[];
  totals: CartTotals;
}