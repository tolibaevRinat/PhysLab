import { View, Text, TextInput, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Header } from "@/components/layout/Header";
import { Badge } from "@/components/ui/Badge";
import { useExperiments } from "@/hooks/use-experiments";
import { useExperimentStore } from "@/store/use-experiment-store";
import { CATEGORIES } from "@/constants/experiments";
import { COLORS } from "@/constants/colors";
import type { Experiment, ExperimentCategory } from "@/types/experiment.types";

const CATEGORY_COLORS: Record<string, string> = {
  mechanics: "#FF7A3D",
  electricity: "#FFD60A",
  optics: "#00C6FF",
  thermodynamics: "#FF4D6A",
};

const EXPERIMENT_ICONS: Record<string, React.ComponentProps<typeof Ionicons>["name"]> = {
  "1": "sync-outline",
  "2": "trending-up-outline",
  "3": "infinite-outline",
  "4": "flash-outline",
  "5": "eye-outline",
  "6": "arrow-down-outline",
  "7": "navigate-outline",
  "8": "thermometer-outline",
};

const difficultyVariant = {
  easy: "success",
  medium: "accent",
  hard: "error",
} as const;

function ExperimentCard({ item }: { item: Experiment }) {
  const { t } = useTranslation();
  const router = useRouter();
  const color = CATEGORY_COLORS[item.category] ?? COLORS.accent;
  const icon = EXPERIMENT_ICONS[item.id] ?? "cube-outline";

  return (
    <Pressable
      onPress={() => router.push(`/experiment/${item.id}`)}
      style={({ pressed }) => ({
        marginHorizontal: 20,
        marginBottom: 12,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View
        style={{
          backgroundColor: COLORS.card,
          borderRadius: 18,
          padding: 16,
          borderLeftWidth: 3,
          borderLeftColor: color,
          flexDirection: "row",
          alignItems: "center",
          gap: 14,
        }}
      >
        {/* Icon */}
        <View
          style={{
            width: 54,
            height: 54,
            borderRadius: 15,
            backgroundColor: color + "22",
            borderWidth: 1,
            borderColor: color + "55",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={icon} size={26} color={color} />
        </View>

        {/* Text */}
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Text
              style={{
                flex: 1,
                color: COLORS.textPrimary,
                fontWeight: "700",
                fontSize: 15,
              }}
            >
              {t(item.titleKey)}
            </Text>
            {item.isNew && (
              <Badge text={t("experiments.new")} variant="accent" />
            )}
          </View>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginTop: 6,
            }}
          >
            <Badge
              text={t(`experiments.difficulty.${item.difficulty}`)}
              variant={difficultyVariant[item.difficulty]}
            />
            {!item.component && (
              <Text style={{ color: COLORS.textSecondary, fontSize: 11 }}>
                {t("experiments.notAvailable")}
              </Text>
            )}
          </View>
        </View>

        {/* Chevron */}
        <Ionicons
          name="chevron-forward"
          size={18}
          color={color}
          style={{ opacity: 0.6 }}
        />
      </View>
    </Pressable>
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
      <View style={{ paddingHorizontal: 20, marginBottom: 14 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: COLORS.card,
            borderRadius: 14,
            paddingHorizontal: 12,
            borderWidth: 1,
            borderColor: COLORS.border,
          }}
        >
          <Ionicons
            name="search-outline"
            size={18}
            color={COLORS.textSecondary}
          />
          <TextInput
            placeholder={t("experiments.search")}
            placeholderTextColor={COLORS.textSecondary}
            value={searchQuery}
            onChangeText={setSearch}
            style={{
              flex: 1,
              paddingVertical: 12,
              paddingHorizontal: 8,
              color: COLORS.textPrimary,
              fontSize: 15,
            }}
          />
          {searchQuery ? (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons
                name="close-circle"
                size={18}
                color={COLORS.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>
      </View>

      {/* Category chips */}
      <View style={{ marginBottom: 16 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={[{ key: null, icon: "apps-outline" as const }, ...CATEGORIES]}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          keyExtractor={(item) => item.key ?? "all"}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item.key;
            const color = item.key
              ? CATEGORY_COLORS[item.key]
              : COLORS.accent;
            return (
              <Pressable
                onPress={() =>
                  setCategory(item.key as ExperimentCategory | null)
                }
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 999,
                  backgroundColor: isActive ? color + "EE" : COLORS.card,
                  borderWidth: 1,
                  borderColor: isActive ? "transparent" : color + "55",
                }}
              >
                <Ionicons
                  name={item.icon}
                  size={13}
                  color={isActive ? "#fff" : color}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "600",
                    color: isActive ? "#fff" : color,
                  }}
                >
                  {item.key
                    ? t(`categories.${item.key}`)
                    : t("categories.all")}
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
        contentContainerStyle={{ paddingTop: 4, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeScreen>
  );
}
