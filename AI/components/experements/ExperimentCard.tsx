// Powered by OnSpace.AI
import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Colors, Spacing, Typography, CategoryColors } from "@/constants/theme";
import { Experiment, ExperimentProgress } from "@/types/experiment.types";

interface ExperimentCardProps {
  experiment: Experiment;
  progress?: ExperimentProgress;
  onPress: () => void;
  horizontal?: boolean;
}

const CATEGORY_ICONS: Record<string, keyof typeof MaterialIcons.glyphMap> = {
  mechanics: "settings",
  electricity: "bolt",
  optics: "visibility",
  thermodynamics: "whatshot",
};

export const ExperimentCard = memo(function ExperimentCard({
  experiment,
  progress,
  onPress,
  horizontal = false,
}: ExperimentCardProps) {
  const categoryColor = CategoryColors[experiment.category];
  const icon = CATEGORY_ICONS[experiment.category] ?? "science";

  if (horizontal) {
    return (
      <Card onPress={onPress} style={styles.horizontalCard} glowing>
        {/* Icon area */}
        <View style={[styles.iconArea, { backgroundColor: categoryColor.bg }]}>
          <MaterialIcons name={icon} size={28} color={categoryColor.text} />
          {experiment.isNew ? <View style={styles.newDot} /> : null}
        </View>
        <View style={styles.horizontalInfo}>
          <Text style={styles.horizontalTitle} numberOfLines={1}>
            {experiment.title}
          </Text>
          <Text style={styles.formulaText}>{experiment.physicsLaw}</Text>
          <View style={styles.badges}>
            <Badge
              type="difficulty"
              difficulty={experiment.difficulty}
              label=""
            />
          </View>
        </View>
        {progress?.completed ? (
          <View style={styles.completedBadge}>
            <MaterialIcons
              name="check-circle"
              size={18}
              color={Colors.success}
            />
          </View>
        ) : null}
      </Card>
    );
  }

  return (
    <Card onPress={onPress} style={styles.card} elevated>
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.iconWrapper,
            {
              backgroundColor: categoryColor.bg,
              borderColor: categoryColor.border,
            },
          ]}
        >
          <MaterialIcons name={icon} size={22} color={categoryColor.text} />
        </View>
        <View style={styles.badgeRow}>
          {experiment.isNew ? <Badge type="new" label="Новое" /> : null}
          {progress?.completed ? (
            <MaterialIcons
              name="check-circle"
              size={18}
              color={Colors.success}
            />
          ) : null}
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {experiment.title}
      </Text>
      <Text style={styles.description} numberOfLines={2}>
        {experiment.description}
      </Text>
      <View style={styles.footer}>
        <Badge type="category" category={experiment.category} label="" />
        <Badge type="difficulty" difficulty={experiment.difficulty} label="" />
        <View style={styles.durationRow}>
          <MaterialIcons name="schedule" size={12} color={Colors.textMuted} />
          <Text style={styles.duration}>{experiment.duration}</Text>
        </View>
      </View>
      {progress && !progress.completed && progress.attempts > 0 ? (
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "40%" }]} />
        </View>
      ) : null}
    </Card>
  );
});

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  title: {
    ...Typography.titleSmall,
    color: Colors.text,
  },
  description: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    flexWrap: "wrap",
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginLeft: "auto",
  },
  duration: {
    ...Typography.labelSmall,
    color: Colors.textMuted,
  },
  progressBar: {
    height: 3,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: "hidden",
    marginTop: Spacing.xs,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  // Horizontal card
  horizontalCard: {
    width: 160,
    marginRight: Spacing.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  iconArea: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  newDot: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  horizontalInfo: {
    gap: 4,
  },
  horizontalTitle: {
    ...Typography.labelLarge,
    color: Colors.text,
  },
  formulaText: {
    fontSize: 11,
    color: Colors.accent,
    fontFamily: "monospace",
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.xs,
    marginTop: 2,
  },
  completedBadge: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
  },
});
