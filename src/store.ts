import { create } from "zustand";
import type { listType } from "./components/layout/Sidebar";
import { AccountDetailsIcon } from "./assets/icons/Icons";

interface UserState {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}
interface UserSelectedState {
  selectedList: listType;
  setSelectedList: (value: listType) => void;
}
export const useLoginState = create<UserState>((set) => ({
  isLoggedIn: false,
  setIsLoggedIn: (x) => set({ isLoggedIn: x }),
}));
export const useSelectedState = create<UserSelectedState>((set) => ({
  selectedList: {
    name: "Account Details",
    id: 1,
    icon: AccountDetailsIcon,
  },
  setSelectedList: (x) => set({ selectedList: x }),
}));
