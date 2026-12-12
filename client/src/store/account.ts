import { create } from "zustand";
import { AccountDetailsIcon } from "@/assets/icons/Icons";
import type { SidebarListItem } from "@/types";

interface AccountSidebarState {
  selectedList: SidebarListItem;
  setSelectedList: (value: SidebarListItem) => void;
}

export const useSelectedState = create<AccountSidebarState>((set) => ({
  selectedList: {
    name: "Account Details",
    id: 1,
    icon: AccountDetailsIcon,
  },
  setSelectedList: (value) => set({ selectedList: value }),
}));