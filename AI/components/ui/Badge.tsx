// Powered by OnSpace.AI
import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  Colors,
  BorderRadius,
  Spacing,
  DifficultyColors,
  CategoryColors,
} from "@/constants/theme";
import {
  ExperimentCategory,
  ExperimentDifficulty,
} from "@/types/experiment.types";

interface BadgeProps {
  label: string;
  type?: "difficulty" | "category" | "new" | "custom";
  difficulty?: ExperimentDifficulty;
  category?: ExperimentCategory;
  bgColor?: string;
  textColor?: string;
}

const DIFFICULTY_LABELS: Record<ExperimentDifficulty, string> = {
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
};

const CATEGORY_LABELS: Record<ExperimentCategory, string> = {
  mechanics: "Механика",
  electricity: "Электричество",
  optics: "Оптика",
  thermodynamics: "Термодинамика",
};

export const Badge = memo(function Badge({
  label,
  type = "custom",
  difficulty,
  category,
  bgColor,
  textColor,
}: BadgeProps) {
  let bg = bgColor ?? Colors.accentLight;
  let fg = textColor ?? Colors.accent;
  let displayLabel = label;

  if (type === "difficulty" && difficulty) {
    bg = DifficultyColors[difficulty].bg;
    fg = DifficultyColors[difficulty].text;
    displayLabel = DIFFICULTY_LABELS[difficulty];
  } else if (type === "category" && category) {
    bg = CategoryColors[category].bg;
    fg = CategoryColors[category].text;
    displayLabel = CATEGORY_LABELS[category];
  } else if (type === "new") {
    bg = "rgba(0, 212, 255, 0.15)";
    fg = Colors.secondary;
    displayLabel = "Новое";
  }

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{displayLabel}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
