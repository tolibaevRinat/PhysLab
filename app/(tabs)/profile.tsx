import { View, Text } from "react-native";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/use-auth-store";
import { signOut } from "@/hooks/use-auth";
import { useProgress } from "@/hooks/use-experiment-progress";
import { COLORS } from "@/constants/colors";

export default function ProfileScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const { data: progressData } = useProgress();

  const completedCount =
    progressData?.filter((p) => p.completed).length ?? 0;
  const totalScore =
    progressData?.reduce((sum, p) => sum + p.score, 0) ?? 0;

  const initials = user?.fullName
    ? user.fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <SafeScreen>
      <Header title={t("profile.title")} />

      <View className="px-5 items-center">
        {/* Avatar */}
        <View className="w-24 h-24 rounded-full bg-accent/20 items-center justify-center mb-4">
          <Text className="text-3xl font-bold text-accent">{initials}</Text>
        </View>

        {/* Name & grade */}
        <Text className="text-xl font-bold text-text-primary">
          {user?.fullName ?? t("profile.guest")}
        </Text>
        {user?.schoolName ? (
          <Text className="text-text-secondary mt-1">{user.schoolName}</Text>
        ) : null}
        {user?.grade ? (
          <Text className="text-text-secondary mt-0.5">
            {t("profile.grade", { grade: user.grade })}
          </Text>
        ) : null}

        {/* Stats */}
        <View className="flex-row gap-3 mt-6 w-full">
          <Card className="flex-1 items-center">
            <Ionicons name="flask" size={28} color={COLORS.accent2} />
            <Text className="text-2xl font-bold text-text-primary mt-2">
              {completedCount}
            </Text>
            <Text className="text-text-secondary text-xs text-center mt-1">
              {t("profile.experimentsCompleted")}
            </Text>
          </Card>
          <Card className="flex-1 items-center">
            <Ionicons name="star" size={28} color={COLORS.success} />
            <Text className="text-2xl font-bold text-text-primary mt-2">
              {totalScore}
            </Text>
            <Text className="text-text-secondary text-xs text-center mt-1">
              {t("profile.pointsEarned")}
            </Text>
          </Card>
        </View>

        {/* Logout */}
        <Button
          title={t("profile.logout")}
          onPress={signOut}
          variant="secondary"
          className="w-full mt-8"
        />
      </View>
    </SafeScreen>
  );
}
