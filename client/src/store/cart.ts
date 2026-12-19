import { fetchCart, saveCart } from "@/api/cart";
import type { CartItem } from "@/types";
import { create } from "zustand";
import { useLoginState } from "./auth";

function mergeCartItems(local: CartItem[], server: CartItem[]): CartItem[] {
  const map = new Map<string, CartItem>();
  for (const item of server) {
    map.set(item.id, { ...item });
  }
  for (const item of local) {
    const existing = map.get(item.id);
    if (existing) {
      map.set(item.id, { ...existing, quantity: existing.quantity + item.quantity });
    } else {
      map.set(item.id, { ...item });
    }
  }
  return Array.from(map.values());
}

async function persistIfSignedIn(items: CartItem[]) {
  const user = useLoginState.getState().user;
  if (!user) {
    return items;
  }
  const saved = await saveCart(items);
  return saved.items;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => Promise<void>;
  updateQuantity: (id: string, delta: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  clearCart: () => Promise<void>;
  setItems: (items: CartItem[]) => void;
  hydrateFromServer: () => Promise<void>;
  mergeGuestCartOnLogin: () => Promise<void>;
}

export const useCartState = create<CartState>((set, get) => ({
  items: [],

  setItems: (items) => set({ items }),

  hydrateFromServer: async () => {
    const cart = await fetchCart();
    set({ items: cart.items });
  },

  mergeGuestCartOnLogin: async () => {
    const localItems = get().items;
    const serverCart = await fetchCart();
    const merged = mergeCartItems(localItems, serverCart.items);
    const savedItems = await persistIfSignedIn(merged);
    set({ items: savedItems });
  },

  addItem: async (item) => {
    const nextItems = (() => {
      const existing = get().items.find((i) => i.id === item.id);
      if (existing) {
        return get().items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i,
        );
      }
      return [...get().items, item];
    })();

    set({ items: nextItems });
    try {
      const savedItems = await persistIfSignedIn(nextItems);
      set({ items: savedItems });
    } catch (err) {
      console.error(err);
    }
  },

  updateQuantity: async (id, delta) => {
    const nextItems = get()
      .items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item,
      )
      .filter((item) => item.quantity > 0);

    set({ items: nextItems });
    try {
      const savedItems = await persistIfSignedIn(nextItems);
      set({ items: savedItems });
    } catch (err) {
      console.error(err);
    }
  },

  removeItem: async (id) => {
    const nextItems = get().items.filter((item) => item.id !== id);
    set({ items: nextItems });
    try {
      const savedItems = await persistIfSignedIn(nextItems);
      set({ items: savedItems });
    } catch (err) {
      console.error(err);
    }
  },

  clearCart: async () => {
    set({ items: [] });
    try {
      await persistIfSignedIn([]);
    } catch (err) {
      console.error(err);
    }
  },
}));

export function selectCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}