import { View, Text, FlatList } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useProgress } from "@/hooks/use-experiment-progress";
import { EXPERIMENTS } from "@/constants/experiments";
import { COLORS } from "@/constants/colors";

export default function ProgressScreen() {
  const { t } = useTranslation();
  const { data: progressData } = useProgress();

  const completedCount =
    progressData?.filter((p) => p.completed).length ?? 0;
  const totalExperiments = EXPERIMENTS.length;
  const completionPercent = Math.round(
    (completedCount / totalExperiments) * 100
  );
  const totalScore =
    progressData?.reduce((sum, p) => sum + p.score, 0) ?? 0;

  return (
    <SafeScreen>
      <Header title={t("progress.title")} />

      <View className="px-5">
        {/* Overall progress */}
        <Card className="mb-4">
          <Text className="text-text-secondary text-sm mb-2">
            {t("progress.completion")}
          </Text>
          <View className="flex-row items-end gap-2">
            <Text className="text-4xl font-bold text-accent">
              {completionPercent}%
            </Text>
            <Text className="text-text-secondary text-sm mb-1">
              ({completedCount}/{totalExperiments})
            </Text>
          </View>
          {/* Progress bar */}
          <View className="h-2 bg-card rounded-full mt-3 overflow-hidden border border-border">
            <View
              className="h-full bg-accent rounded-full"
              style={{ width: `${completionPercent}%` }}
            />
          </View>
        </Card>

        {/* Stats row */}
        <View className="flex-row gap-3 mb-4">
          <Card className="flex-1 items-center">
            <Ionicons name="flask" size={24} color={COLORS.accent2} />
            <Text className="text-2xl font-bold text-text-primary mt-1">
              {completedCount}
            </Text>
            <Text className="text-text-secondary text-xs mt-0.5">
              {t("progress.completed")}
            </Text>
          </Card>
          <Card className="flex-1 items-center">
            <Ionicons name="star" size={24} color={COLORS.success} />
            <Text className="text-2xl font-bold text-text-primary mt-1">
              {totalScore}
            </Text>
            <Text className="text-text-secondary text-xs mt-0.5">
              {t("progress.score")}
            </Text>
          </Card>
        </View>

        {/* Activity placeholder */}
        <Card className="mb-4">
          <Text className="text-text-secondary text-sm mb-2">
            {t("progress.activity")}
          </Text>
          <View className="h-32 items-center justify-center">
            <Ionicons
              name="analytics-outline"
              size={40}
              color={COLORS.textSecondary}
            />
            <Text className="text-text-secondary text-xs mt-2">
              {t("common.comingSoon")}
            </Text>
          </View>
        </Card>

        {/* Completed experiments list */}
        {progressData && progressData.length > 0 ? (
          <FlatList
            data={progressData}
            scrollEnabled={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const experiment = EXPERIMENTS.find(
                (e) => e.id === item.experimentId
              );
              if (!experiment) return null;
              return (
                <Card className="mb-2">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-text-primary font-medium">
                      {t(experiment.titleKey)}
                    </Text>
                    <View className="flex-row items-center gap-2">
                      <Badge
                        text={`${item.score} ${t("progress.score").toLowerCase()}`}
                        variant="success"
                      />
                      {item.completed && (
                        <Ionicons
                          name="checkmark-circle"
                          size={20}
                          color={COLORS.success}
                        />
                      )}
                    </View>
                  </View>
                </Card>
              );
            }}
          />
        ) : (
          <Card>
            <View className="items-center py-4">
              <Ionicons
                name="trophy-outline"
                size={32}
                color={COLORS.textSecondary}
              />
              <Text className="text-text-secondary mt-2 text-sm">
                {t("progress.noProgress")}
              </Text>
            </View>
          </Card>
        )}
      </View>
    </SafeScreen>
  );
}
