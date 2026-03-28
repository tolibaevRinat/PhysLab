import { View, Text, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAuthStore } from "@/store/use-auth-store";
import { useRecommendedExperiments } from "@/hooks/use-experiments";
import { CATEGORIES } from "@/constants/experiments";
import { COLORS } from "@/constants/colors";

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const recommended = useRecommendedExperiments();

  const greeting = user?.fullName
    ? t("home.greeting", { name: user.fullName })
    : t("home.greetingDefault");

  return (
    <SafeScreen>
      <ScrollView className="flex-1" contentContainerClassName="pb-6">
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-2xl font-bold text-text-primary">
            {greeting}
          </Text>
          <Text className="text-text-secondary mt-1">
            PhysLab — fizika tajribalari
          </Text>
        </View>

        {/* Recommended */}
        <View className="mt-6">
          <Text className="text-lg font-semibold text-text-primary px-5 mb-3">
            {t("home.recommended")}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="px-5 gap-3"
          >
            {recommended.map((exp) => (
              <Card
                key={exp.id}
                onPress={() => router.push(`/experiment/${exp.id}`)}
                className="w-56"
              >
                <View className="h-28 bg-accent/10 rounded-xl items-center justify-center mb-3">
                  <Ionicons name="cube-outline" size={40} color={COLORS.accent} />
                </View>
                <Text className="text-text-primary font-semibold text-base">
                  {t(exp.titleKey)}
                </Text>
                <View className="flex-row items-center mt-2 gap-2">
                  <Badge
                    text={t(`categories.${exp.category}`)}
                    variant="accent"
                  />
                  <Badge
                    text={t(`experiments.difficulty.${exp.difficulty}`)}
                    variant="default"
                  />
                </View>
              </Card>
            ))}
          </ScrollView>
        </View>

        {/* Categories */}
        <View className="mt-8 px-5">
          <Text className="text-lg font-semibold text-text-primary mb-3">
            {t("home.categories")}
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat.key}
                onPress={() => {
                  router.push("/(tabs)/experiments");
                }}
                className="bg-card rounded-2xl p-4 w-[48%] items-center"
              >
                <View className="w-12 h-12 rounded-full bg-accent/10 items-center justify-center mb-2">
                  <Ionicons
                    name={cat.icon as keyof typeof Ionicons.glyphMap}
                    size={24}
                    color={COLORS.accent}
                  />
                </View>
                <Text className="text-text-primary font-medium text-sm">
                  {t(`categories.${cat.key}`)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Continue learning */}
        <View className="mt-8 px-5">
          <Text className="text-lg font-semibold text-text-primary mb-3">
            {t("home.continue")}
          </Text>
          <Card>
            <View className="items-center py-4">
              <Ionicons name="book-outline" size={32} color={COLORS.textSecondary} />
              <Text className="text-text-secondary mt-2 text-sm">
                {t("home.noRecent")}
              </Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}
