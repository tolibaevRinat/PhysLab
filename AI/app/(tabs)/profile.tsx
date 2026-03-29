// Powered by OnSpace.AI
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  Platform,
  Modal,
  StyleSheet,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Typography, BorderRadius } from "@/constants/theme";
import { useAuth } from "@/hooks/use-auth";
import { useExperimentProgress } from "@/hooks/use-experiment-progress";
import { EXPERIMENTS } from "@/constants/experiments";

interface MenuItem {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  value?: string;
  color?: string;
  onPress: () => void;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { stats, completionPercentage } = useExperimentProgress();
  const [alertVisible, setAlertVisible] = useState(false);

  const handleSignOut = () => {
    if (Platform.OS === "web") {
      setAlertVisible(true);
    } else {
      Alert.alert("Выйти", "Ты уверен, что хочешь выйти?", [
        { text: "Отмена", style: "cancel" },
        {
          text: "Выйти",
          style: "destructive",
          onPress: () => {
            signOut();
            router.replace("/(auth)/login");
          },
        },
      ]);
    }
  };

  const menuItems: MenuItem[] = [
    {
      icon: "school",
      label: "Школа",
      value: user?.schoolName,
      onPress: () => {},
    },
    {
      icon: "grade",
      label: "Класс",
      value: `${user?.grade} класс`,
      onPress: () => {},
    },
    { icon: "notifications", label: "Уведомления", onPress: () => {} },
    { icon: "help-outline", label: "Помощь", onPress: () => {} },
    {
      icon: "info-outline",
      label: "О приложении",
      value: "v1.0.0",
      onPress: () => {},
    },
  ];

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <Text style={styles.pageTitle}>Профиль</Text>

        {/* Avatar card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.fullName?.charAt(0).toUpperCase() ?? "U"}
              </Text>
            </View>
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.fullName}>{user?.fullName}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatCard
            value={String(stats.experimentsCompleted)}
            label="Пройдено"
            color={Colors.accent}
          />
          <StatCard
            value={`${completionPercentage}%`}
            label="Прогресс"
            color={Colors.secondary}
          />
          <StatCard
            value={String(stats.totalScore)}
            label="Баллов"
            color={Colors.success}
          />
          <StatCard
            value={`${stats.streak}🔥`}
            label="Серия"
            color={Colors.warning}
          />
        </View>

        {/* Achievement strip */}
        <View style={styles.achievementCard}>
          <MaterialIcons name="emoji-events" size={20} color={Colors.warning} />
          <View style={styles.achievementInfo}>
            <Text style={styles.achievementTitle}>Начинающий физик</Text>
            <Text style={styles.achievementSub}>
              Пройди {EXPERIMENTS.length} экспериментов для следующего уровня
            </Text>
          </View>
          <Text style={styles.achievementProgress}>
            {stats.experimentsCompleted}/{EXPERIMENTS.length}
          </Text>
        </View>

        {/* Menu */}
        <Text style={styles.sectionTitle}>Настройки</Text>
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              style={({ pressed }) => [
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={styles.menuLeft}>
                <View style={styles.menuIconWrapper}>
                  <MaterialIcons
                    name={item.icon}
                    size={20}
                    color={item.color ?? Colors.accent}
                  />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <View style={styles.menuRight}>
                {item.value ? (
                  <Text style={styles.menuValue}>{item.value}</Text>
                ) : null}
                <MaterialIcons
                  name="chevron-right"
                  size={20}
                  color={Colors.textMuted}
                />
              </View>
            </Pressable>
          ))}
        </View>

        {/* Sign out */}
        <Pressable
          onPress={handleSignOut}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && { opacity: 0.8 },
          ]}
        >
          <MaterialIcons name="logout" size={20} color={Colors.error} />
          <Text style={styles.signOutText}>Выйти из аккаунта</Text>
        </Pressable>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>

      {/* Web alert */}
      {Platform.OS === "web" ? (
        <Modal visible={alertVisible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Выйти</Text>
              <Text style={styles.modalMsg}>Ты уверен, что хочешь выйти?</Text>
              <View style={styles.modalButtons}>
                <Pressable
                  style={[styles.modalBtn, styles.modalBtnCancel]}
                  onPress={() => setAlertVisible(false)}
                >
                  <Text style={styles.modalBtnCancelText}>Отмена</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalBtn, styles.modalBtnDanger]}
                  onPress={() => {
                    setAlertVisible(false);
                    signOut();
                    router.replace("/(auth)/login");
                  }}
                >
                  <Text style={styles.modalBtnDangerText}>Выйти</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      ) : null}
    </SafeAreaView>
  );
}

function StatCard({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: string;
}) {
  return (
    <View style={[statStyles.card, { borderColor: `${color}30` }]}>
      <Text style={[statStyles.value, { color }]}>{value}</Text>
      <Text style={statStyles.label}>{label}</Text>
    </View>
  );
}

const statStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    alignItems: "center",
    borderWidth: 1,
  },
  value: { ...Typography.titleSmall },
  label: {
    ...Typography.labelSmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: Spacing.md, paddingTop: Spacing.sm },
  pageTitle: {
    ...Typography.displayMedium,
    color: Colors.text,
    marginBottom: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.titleSmall,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
  },
  // Profile card
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.2)",
    marginBottom: Spacing.md,
  },
  avatarWrapper: { position: "relative" },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { ...Typography.displayMedium, color: Colors.white },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  profileInfo: { flex: 1 },
  fullName: { ...Typography.titleMedium, color: Colors.text },
  email: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 3 },
  // Stats
  statsRow: { flexDirection: "row", gap: Spacing.sm, marginBottom: Spacing.md },
  // Achievement
  achievementCard: {
    backgroundColor: "rgba(255,165,2,0.08)",
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(255,165,2,0.2)",
  },
  achievementInfo: { flex: 1 },
  achievementTitle: { ...Typography.labelLarge, color: Colors.warning },
  achievementSub: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  achievementProgress: { ...Typography.labelLarge, color: Colors.warning },
  // Menu
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    minHeight: 56,
  },
  menuItemBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: Spacing.md },
  menuIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.accentLight,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { ...Typography.bodyMedium, color: Colors.text },
  menuRight: { flexDirection: "row", alignItems: "center", gap: Spacing.xs },
  menuValue: { ...Typography.bodySmall, color: Colors.textSecondary },
  // Sign out
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    backgroundColor: Colors.errorLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(255,71,87,0.2)",
    minHeight: 52,
  },
  signOutText: { ...Typography.labelLarge, color: Colors.error },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    width: 300,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalTitle: {
    ...Typography.titleMedium,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  modalMsg: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    justifyContent: "flex-end",
  },
  modalBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  modalBtnCancel: { backgroundColor: Colors.border },
  modalBtnCancelText: { ...Typography.labelLarge, color: Colors.text },
  modalBtnDanger: { backgroundColor: Colors.error },
  modalBtnDangerText: { ...Typography.labelLarge, color: Colors.white },
});
