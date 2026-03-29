// Powered by OnSpace.AI
import React, { useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  FlatList,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Colors,
  Spacing,
  Typography,
  CategoryColors,
  BorderRadius,
} from "@/constants/theme";
import { useAuthStore } from "@/store/use-auth-store";
import { useExperiments } from "@/hooks/use-experiments";
import { useExperimentProgress } from "@/hooks/use-experiment-progress";
import { ExperimentCard } from "@/components/experiments/ExperimentCard";
import { Experiment, ExperimentCategory } from "@/types/experiment.types";

const CATEGORY_ICONS: Record<
  ExperimentCategory,
  keyof typeof MaterialIcons.glyphMap
> = {
  mechanics: "settings",
  electricity: "bolt",
  optics: "visibility",
  thermodynamics: "whatshot",
};

const CATEGORY_LABELS: Record<ExperimentCategory, string> = {
  mechanics: "Механика",
  electricity: "Электричество",
  optics: "Оптика",
  thermodynamics: "Термодинамика",
};

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { recommendedExperiments, categories } = useExperiments();
  const { recentExperiments, stats, completionPercentage, getProgress } =
    useExperimentProgress();

  const firstName = user?.fullName?.split(" ")[0] ?? "Ученик";

  const handleExperimentPress = useCallback(
    (id: string) => router.push(`/experiment/${id}`),
    [router],
  );

  const handleCategoryPress = useCallback(
    (category: ExperimentCategory) => {
      router.push("/experiments");
    },
    [router],
  );

  const renderRecommended = useCallback(
    ({ item }: { item: Experiment }) => (
      <ExperimentCard
        experiment={item}
        progress={getProgress(item.id)}
        onPress={() => handleExperimentPress(item.id)}
        horizontal
      />
    ),
    [getProgress, handleExperimentPress],
  );

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Привет, {firstName} 👋</Text>
            <Text style={styles.subGreeting}>
              {user?.schoolName} · {user?.grade} класс
            </Text>
          </View>
          <Pressable
            onPress={() => router.push("/profile")}
            style={({ pressed }) => [
              styles.avatarButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {firstName.charAt(0).toUpperCase()}
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Progress Summary */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Общий прогресс</Text>
            <Text style={styles.progressPercent}>{completionPercentage}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${completionPercentage}%` },
              ]}
            />
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.experimentsCompleted}</Text>
              <Text style={styles.statLabel}>Пройдено</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalScore}</Text>
              <Text style={styles.statLabel}>Баллов</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: Colors.warning }]}>
                {stats.streak}
              </Text>
              <Text style={styles.statLabel}>🔥 Серия</Text>
            </View>
          </View>
        </View>

        {/* Recommended experiments */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Рекомендованные</Text>
          <Pressable onPress={() => router.push("/experiments")}>
            <Text style={styles.seeAll}>Все →</Text>
          </Pressable>
        </View>

        <FlatList
          data={recommendedExperiments}
          renderItem={renderRecommended}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          scrollEnabled
        />

        {/* Categories */}
        <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>
          Категории
        </Text>
        <View style={styles.categoriesGrid}>
          {(Object.keys(CATEGORY_LABELS) as ExperimentCategory[]).map((cat) => {
            const colors = CategoryColors[cat];
            return (
              <Pressable
                key={cat}
                onPress={() => handleCategoryPress(cat)}
                style={({ pressed }) => [
                  styles.categoryCard,
                  { borderColor: colors.border },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <View
                  style={[styles.categoryIcon, { backgroundColor: colors.bg }]}
                >
                  <MaterialIcons
                    name={CATEGORY_ICONS[cat]}
                    size={22}
                    color={colors.text}
                  />
                </View>
                <Text style={[styles.categoryLabel, { color: colors.text }]}>
                  {CATEGORY_LABELS[cat]}
                </Text>
                <Text style={styles.categoryCount}>
                  {categories.find((c) => c.id === cat)?.count ?? 0} опытов
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Recent experiments */}
        {recentExperiments.length > 0 ? (
          <>
            <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>
              Продолжи изучение
            </Text>
            {recentExperiments.map(({ experiment, progress }) =>
              experiment ? (
                <ExperimentCard
                  key={experiment.id}
                  experiment={experiment}
                  progress={progress}
                  onPress={() => handleExperimentPress(experiment.id)}
                />
              ) : null,
            )}
          </>
        ) : null}

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  greeting: {
    ...Typography.displayMedium,
    color: Colors.text,
  },
  subGreeting: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  avatarButton: {},
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    ...Typography.titleMedium,
    color: Colors.white,
  },
  // Progress card
  progressCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.2)",
    marginBottom: Spacing.lg,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  progressTitle: {
    ...Typography.titleSmall,
    color: Colors.text,
  },
  progressPercent: {
    ...Typography.titleMedium,
    color: Colors.accent,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: { alignItems: "center" },
  statValue: {
    ...Typography.titleMedium,
    color: Colors.text,
  },
  statLabel: {
    ...Typography.labelSmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.border,
  },
  // Sections
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.titleSmall,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  seeAll: {
    ...Typography.labelMedium,
    color: Colors.accent,
  },
  horizontalList: {
    paddingBottom: Spacing.sm,
  },
  // Categories grid
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  categoryCard: {
    width: "47%",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  categoryIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  categoryLabel: {
    ...Typography.labelLarge,
  },
  categoryCount: {
    ...Typography.labelSmall,
    color: Colors.textMuted,
  },
});
