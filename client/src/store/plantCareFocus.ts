import { create } from "zustand";
import type { PlantCareFocus } from "@/data/plantCareGuides";

interface PlantCareFocusState {
  focusedPlant: PlantCareFocus | null;
  openPlantCareFor: (plant: PlantCareFocus) => void;
  clearFocusedPlant: () => void;
}

export const usePlantCareFocus = create<PlantCareFocusState>((set) => ({
  focusedPlant: null,
  openPlantCareFor: (plant) => set({ focusedPlant: plant }),
  clearFocusedPlant: () => set({ focusedPlant: null }),
}));