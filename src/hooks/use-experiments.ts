import { useMemo } from "react";
import { EXPERIMENTS } from "@/constants/experiments";
import { useExperimentStore } from "@/store/use-experiment-store";
import type { Experiment } from "@/types/experiment.types";
import { useTranslation } from "react-i18next";

export function useExperiments() {
  const { selectedCategory, searchQuery } = useExperimentStore();
  const { t } = useTranslation();

  const filtered = useMemo(() => {
    let result = EXPERIMENTS;

    if (selectedCategory) {
      result = result.filter((e) => e.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((e) => {
        const title = t(e.titleKey).toLowerCase();
        return title.includes(query);
      });
    }

    return result;
  }, [selectedCategory, searchQuery, t]);

  return filtered;
}

export function useExperiment(id: string): Experiment | undefined {
  return EXPERIMENTS.find((e) => e.id === id);
}

export function useRecommendedExperiments(): Experiment[] {
  return EXPERIMENTS.filter((e) => e.component !== null).slice(0, 3);
}
