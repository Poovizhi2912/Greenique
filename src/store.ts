import { create } from "zustand";
import type { listType } from "./components/layout/Sidebar";
import { AccountDetailsIcon } from "./assets/icons/Icons";

export type AppPage = "home" | "shop" | "plant-care" | "checkout";

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  sku: string;
  price: number;
  quantity: number;
  image: string;
}

interface UserState {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}

interface NavigationState {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
}

interface UserSelectedState {
  selectedList: listType;
  setSelectedList: (value: listType) => void;
}

export const useLoginState = create<UserState>((set) => ({
  isLoggedIn: false,
  setIsLoggedIn: (x) => set({ isLoggedIn: x }),
}));

export const useNavigationState = create<NavigationState>((set) => ({
  currentPage: "home",
  setCurrentPage: (page) => set({ currentPage: page }),
}));

export const useSelectedState = create<UserSelectedState>((set) => ({
  selectedList: {
    name: "Account Details",
    id: 1,
    icon: AccountDetailsIcon,
  },
  setSelectedList: (x) => set({ selectedList: x }),
}));
