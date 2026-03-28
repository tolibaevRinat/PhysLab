import { View, Text, TextInput, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useExperiments } from "@/hooks/use-experiments";
import { useExperimentStore } from "@/store/use-experiment-store";
import { CATEGORIES } from "@/constants/experiments";
import { COLORS } from "@/constants/colors";
import type { Experiment, ExperimentCategory } from "@/types/experiment.types";

const difficultyVariant = {
  easy: "success",
  medium: "accent",
  hard: "error",
} as const;

function ExperimentCard({ item }: { item: Experiment }) {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <Card
      onPress={() => router.push(`/experiment/${item.id}`)}
      className="mx-5 mb-3"
    >
      <View className="flex-row items-center">
        <View className="w-14 h-14 rounded-xl bg-accent/10 items-center justify-center mr-3">
          <Ionicons name="cube-outline" size={28} color={COLORS.accent} />
        </View>
        <View className="flex-1">
          <View className="flex-row items-center gap-2">
            <Text className="text-text-primary font-semibold text-base flex-1">
              {t(item.titleKey)}
            </Text>
            {item.isNew && (
              <Badge text={t("experiments.new")} variant="accent" />
            )}
          </View>
          <View className="flex-row items-center gap-2 mt-1.5">
            <Badge
              text={t(`categories.${item.category}`)}
              variant="default"
            />
            <Badge
              text={t(`experiments.difficulty.${item.difficulty}`)}
              variant={difficultyVariant[item.difficulty]}
            />
            {!item.component && (
              <Text className="text-text-secondary text-xs">
                {t("experiments.notAvailable")}
              </Text>
            )}
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
      </View>
    </Card>
  );
}

export default function ExperimentsScreen() {
  const { t } = useTranslation();
  const experiments = useExperiments();
  const { selectedCategory, searchQuery, setCategory, setSearch } =
    useExperimentStore();

  return (
    <SafeScreen>
      <Header title={t("experiments.catalog")} />

      {/* Search */}
      <View className="px-5 mb-3">
        <View className="flex-row items-center bg-card rounded-xl px-3 border border-border">
          <Ionicons name="search-outline" size={20} color={COLORS.textSecondary} />
          <TextInput
            placeholder={t("experiments.search")}
            placeholderTextColor={COLORS.textSecondary}
            value={searchQuery}
            onChangeText={setSearch}
            className="flex-1 py-3 px-2 text-text-primary text-base"
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={20} color={COLORS.textSecondary} />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Category chips */}
      <View className="mb-3">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[{ key: null, icon: "apps-outline" }, ...CATEGORIES]}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          keyExtractor={(item) => item.key ?? "all"}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item.key;
            return (
              <Pressable
                onPress={() =>
                  setCategory(item.key as ExperimentCategory | null)
                }
                className={`flex-row items-center gap-1.5 px-3.5 py-2 rounded-full ${
                  isActive ? "bg-accent" : "bg-card"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    isActive ? "text-white" : "text-text-secondary"
                  }`}
                >
                  {item.key ? t(`categories.${item.key}`) : t("categories.all")}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>

      {/* Experiment list */}
      <FlatList
        data={experiments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExperimentCard item={item} />}
        contentContainerStyle={{ paddingTop: 4, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeScreen>
  );
}
