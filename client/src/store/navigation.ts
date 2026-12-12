import { create } from "zustand";
import type { AppPage } from "@/types";

interface NavigationState {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
}

export const useNavigationState = create<NavigationState>((set) => ({
  currentPage: "home",
  setCurrentPage: (page) => set({ currentPage: page }),
}));