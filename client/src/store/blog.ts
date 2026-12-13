import { create } from "zustand";
import type { PlantCareFocus } from "@/data/plantCareGuides";

interface BlogNavigationState {
  activeArticleId: string | null;
  articlePlantContext: PlantCareFocus | null;
  openArticle: (id: string) => void;
  openArticleForPlant: (id: string, plant: PlantCareFocus | null) => void;
  closeArticle: () => void;
}

export const useBlogNavigation = create<BlogNavigationState>((set) => ({
  activeArticleId: null,
  articlePlantContext: null,
  openArticle: (id) => set({ activeArticleId: id, articlePlantContext: null }),
  openArticleForPlant: (id, plant) =>
    set({ activeArticleId: id, articlePlantContext: plant }),
  closeArticle: () => set({ activeArticleId: null, articlePlantContext: null }),
}));