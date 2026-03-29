// Powered by OnSpace.AI
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Colors,
  Spacing,
  Typography,
  BorderRadius,
  DifficultyColors,
  CategoryColors,
} from "@/constants/theme";
import { useExperimentProgress } from "@/hooks/use-experiment-progress";
import { EXPERIMENTS } from "@/constants/experiments";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const MOCK_ACTIVITY = [0.2, 0.8, 0.5, 1.0, 0.3, 0.6, 0.4];

export default function ProgressScreen() {
  const router = useRouter();
  const { stats, completionPercentage, completedExperiments } =
    useExperimentProgress();

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Прогресс</Text>
          <Text style={styles.subtitle}>Твои результаты обучения</Text>
        </View>

        {/* Overall progress ring */}
        <View style={styles.overallCard}>
          <View style={styles.ringContainer}>
            <View style={styles.ringOuter}>
              <View style={styles.ringInner}>
                <Text style={styles.ringValue}>{completionPercentage}%</Text>
                <Text style={styles.ringLabel}>пройдено</Text>
              </View>
            </View>
          </View>
          <View style={styles.overallStats}>
            <StatRow
              icon="check-circle"
              label="Завершено"
              value={`${stats.experimentsCompleted} из ${EXPERIMENTS.length}`}
              color={Colors.success}
            />
            <StatRow
              icon="star"
              label="Сред. балл"
              value={`${stats.averageScore} / 100`}
              color={Colors.warning}
            />
            <StatRow
              icon="replay"
              label="Попыток"
              value={String(stats.totalAttempts)}
              color={Colors.secondary}
            />
            <StatRow
              icon="local-fire-department"
              label="Серия"
              value={`${stats.streak} дней`}
              color={Colors.error}
            />
          </View>
        </View>

        {/* Weekly activity */}
        <Text style={styles.sectionTitle}>Активность за неделю</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityBars}>
            {WEEK_DAYS.map((day, i) => (
              <View key={day} style={styles.barColumn}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${MOCK_ACTIVITY[i] * 100}%`,
                        backgroundColor:
                          MOCK_ACTIVITY[i] > 0.7
                            ? Colors.accent
                            : Colors.accentLight,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.barLabel}>{day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Completed experiments */}
        <Text style={styles.sectionTitle}>Пройденные эксперименты</Text>

        {completedExperiments.length === 0 ? (
          <View style={styles.emptyCard}>
            <MaterialIcons name="science" size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Ещё ничего не пройдено</Text>
            <Text style={styles.emptySubtext}>
              Начни с первого эксперимента!
            </Text>
          </View>
        ) : (
          completedExperiments.map(({ experiment, progress }) =>
            experiment ? (
              <View key={experiment.id} style={styles.completedCard}>
                <View style={styles.completedLeft}>
                  <View
                    style={[
                      styles.completedIcon,
                      {
                        backgroundColor: CategoryColors[experiment.category].bg,
                      },
                    ]}
                  >
                    <MaterialIcons
                      name="check"
                      size={18}
                      color={Colors.success}
                    />
                  </View>
                  <View style={styles.completedInfo}>
                    <Text style={styles.completedTitle}>
                      {experiment.title}
                    </Text>
                    <Text style={styles.completedMeta}>
                      {experiment.duration} · {progress.attempts} попыток
                    </Text>
                  </View>
                </View>
                <View style={styles.scoreContainer}>
                  <Text style={styles.scoreValue}>{progress.score}</Text>
                  <Text style={styles.scoreLabel}>баллов</Text>
                </View>
              </View>
            ) : null,
          )
        )}

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatRow({
  icon,
  label,
  value,
  color,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={statStyles.row}>
      <MaterialIcons name={icon} size={18} color={color} />
      <Text style={statStyles.label}>{label}</Text>
      <Text style={[statStyles.value, { color }]}>{value}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  label: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    flex: 1,
  },
  value: {
    ...Typography.labelLarge,
  },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: Spacing.md, paddingTop: Spacing.sm },
  header: { marginBottom: Spacing.lg, paddingTop: Spacing.sm },
  title: { ...Typography.displayMedium, color: Colors.text },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    ...Typography.titleSmall,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  // Overall card
  overallCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.2)",
    marginBottom: Spacing.md,
  },
  ringContainer: { alignItems: "center", justifyContent: "center" },
  ringOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.accentLight,
    borderWidth: 6,
    borderColor: Colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  ringInner: { alignItems: "center" },
  ringValue: { ...Typography.titleLarge, color: Colors.accent },
  ringLabel: {
    ...Typography.labelSmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  overallStats: { flex: 1, gap: 2 },
  // Activity bars
  activityCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activityBars: {
    flexDirection: "row",
    gap: Spacing.sm,
    height: 80,
    alignItems: "flex-end",
  },
  barColumn: { flex: 1, alignItems: "center", gap: 4 },
  barTrack: {
    flex: 1,
    width: "100%",
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  barFill: { width: "100%", borderRadius: 4 },
  barLabel: { ...Typography.labelSmall, color: Colors.textMuted },
  // Completed list
  completedCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  completedLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    flex: 1,
  },
  completedIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  completedInfo: { flex: 1 },
  completedTitle: { ...Typography.labelLarge, color: Colors.text },
  completedMeta: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scoreContainer: { alignItems: "center" },
  scoreValue: { ...Typography.titleSmall, color: Colors.success },
  scoreLabel: { ...Typography.labelSmall, color: Colors.textMuted },
  // Empty
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: "center",
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyText: { ...Typography.titleSmall, color: Colors.textSecondary },
  emptySubtext: { ...Typography.bodySmall, color: Colors.textMuted },
});
