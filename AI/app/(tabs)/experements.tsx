// Powered by OnSpace.AI
import React, { useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Colors,
  Spacing,
  Typography,
  BorderRadius,
  CategoryColors,
} from "@/constants/theme";
import { useExperiments } from "@/hooks/use-experiments";
import { useExperimentProgress } from "@/hooks/use-experiment-progress";
import { ExperimentCard } from "@/components/experiments/ExperimentCard";
import {
  Experiment,
  ExperimentCategory,
  ExperimentDifficulty,
} from "@/types/experiment.types";

const DIFFICULTY_OPTIONS: {
  id: ExperimentDifficulty | "all";
  label: string;
}[] = [
  { id: "all", label: "Все" },
  { id: "easy", label: "Лёгкий" },
  { id: "medium", label: "Средний" },
  { id: "hard", label: "Сложный" },
];

export default function ExperimentsScreen() {
  const router = useRouter();
  const {
    experiments,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
  } = useExperiments();
  const { getProgress } = useExperimentProgress();

  const handleExperimentPress = useCallback(
    (id: string) => router.push(`/experiment/${id}`),
    [router],
  );

  const renderItem = useCallback(
    ({ item }: { item: Experiment }) => (
      <ExperimentCard
        experiment={item}
        progress={getProgress(item.id)}
        onPress={() => handleExperimentPress(item.id)}
      />
    ),
    [getProgress, handleExperimentPress],
  );

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Каталог опытов</Text>
        <Text style={styles.subtitle}>{experiments.length} экспериментов</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={20}
          color={Colors.textSecondary}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Поиск по названию..."
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
          accessibilityLabel="Поиск экспериментов"
        />
        {searchQuery.length > 0 ? (
          <Pressable
            onPress={() => setSearchQuery("")}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <MaterialIcons
              name="close"
              size={18}
              color={Colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>

      {/* Category filter */}
      <View style={styles.filterRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          <Pressable
            onPress={() => setSelectedCategory("all")}
            style={[
              styles.chip,
              selectedCategory === "all" && styles.chipActive,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                selectedCategory === "all" && styles.chipTextActive,
              ]}
            >
              Все
            </Text>
          </Pressable>
          {categories.map((cat) => {
            const colors = CategoryColors[cat.id];
            const isSelected = selectedCategory === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelectedCategory(isSelected ? "all" : cat.id)}
                style={[
                  styles.chip,
                  isSelected && {
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    isSelected && { color: colors.text },
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Difficulty filter */}
      <View style={styles.difficultyRow}>
        {DIFFICULTY_OPTIONS.map((opt) => (
          <Pressable
            key={opt.id}
            onPress={() => setSelectedDifficulty(opt.id)}
            style={[
              styles.difficultyChip,
              selectedDifficulty === opt.id && styles.difficultyChipActive,
            ]}
          >
            <Text
              style={[
                styles.difficultyText,
                selectedDifficulty === opt.id && styles.difficultyTextActive,
              ]}
            >
              {opt.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Results */}
      <FlatList
        data={experiments}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialIcons
              name="search-off"
              size={48}
              color={Colors.textMuted}
            />
            <Text style={styles.emptyText}>Ничего не найдено</Text>
            <Text style={styles.emptySubtext}>Попробуйте изменить фильтры</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.displayMedium,
    color: Colors.text,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 48,
  },
  searchIcon: { marginRight: Spacing.sm },
  searchInput: {
    flex: 1,
    ...Typography.bodyMedium,
    color: Colors.text,
    paddingVertical: Spacing.sm,
  },
  // Category chips
  filterRow: {
    marginBottom: Spacing.sm,
  },
  chips: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    flexDirection: "row",
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 36,
    justifyContent: "center",
  },
  chipActive: {
    backgroundColor: Colors.accentLight,
    borderColor: "rgba(108,99,255,0.4)",
  },
  chipText: {
    ...Typography.labelMedium,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.accent,
  },
  // Difficulty chips
  difficultyRow: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  difficultyChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  difficultyChipActive: {
    backgroundColor: Colors.accentLight,
    borderColor: Colors.accent,
  },
  difficultyText: {
    ...Typography.labelSmall,
    color: Colors.textSecondary,
  },
  difficultyTextActive: {
    color: Colors.accent,
  },
  list: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  empty: {
    alignItems: "center",
    paddingVertical: Spacing.xxl,
    gap: Spacing.sm,
  },
  emptyText: {
    ...Typography.titleSmall,
    color: Colors.textSecondary,
  },
  emptySubtext: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
  },
});
