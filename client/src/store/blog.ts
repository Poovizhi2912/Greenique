import { create } from "zustand";

interface BlogNavigationState {
  activeArticleId: string | null;
  openArticle: (id: string) => void;
  closeArticle: () => void;
}

export const useBlogNavigation = create<BlogNavigationState>((set) => ({
  activeArticleId: null,
  openArticle: (id) => set({ activeArticleId: id }),
  closeArticle: () => set({ activeArticleId: null }),
}));