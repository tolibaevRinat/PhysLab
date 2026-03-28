import { create } from "zustand";
import type { ExperimentCategory, SimulationState } from "@/types/experiment.types";

interface ExperimentStore {
  selectedCategory: ExperimentCategory | null;
  searchQuery: string;
  currentExperimentId: string | null;
  simulationState: SimulationState;
  parameters: Record<string, number>;
  setCategory: (category: ExperimentCategory | null) => void;
  setSearch: (query: string) => void;
  setExperiment: (id: string | null) => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
  setParameter: (key: string, value: number) => void;
  resetParameters: (defaults: Record<string, number>) => void;
}

export const useExperimentStore = create<ExperimentStore>((set) => ({
  selectedCategory: null,
  searchQuery: "",
  currentExperimentId: null,
  simulationState: "idle",
  parameters: {},
  setCategory: (selectedCategory) => set({ selectedCategory }),
  setSearch: (searchQuery) => set({ searchQuery }),
  setExperiment: (currentExperimentId) =>
    set({ currentExperimentId, simulationState: "idle" }),
  play: () => set({ simulationState: "playing" }),
  pause: () => set({ simulationState: "paused" }),
  reset: () => set({ simulationState: "idle" }),
  setParameter: (key, value) =>
    set((state) => ({ parameters: { ...state.parameters, [key]: value } })),
  resetParameters: (defaults) => set({ parameters: defaults }),
}));
