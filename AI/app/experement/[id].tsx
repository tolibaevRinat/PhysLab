// Powered by OnSpace.AI
import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { useExperimentStore } from "@/store/use-experiment-store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PendulumScene } from "@/components/experiments/PendulumScene";
import { InclinedPlane } from "@/components/experiments/InclinedPlane";
import { SpringScene } from "@/components/experiments/SpringScene";
import { ParameterSlider } from "@/components/experiments/ParameterSlider";
import {
  PendulumParams,
  InclinedPlaneParams,
  SpringParams,
  SimulationState,
} from "@/types/experiment.types";
import {
  PENDULUM_DEFAULTS,
  INCLINED_PLANE_DEFAULTS,
  SPRING_DEFAULTS,
} from "@/constants/physics";

export default function ExperimentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getExperimentById } = useExperiments();
  const { getProgress, recordAttempt } = useExperimentProgress();
  const { simulationState, setSimulationState } = useExperimentStore();

  const experiment = getExperimentById(id ?? "");
  const progress = getProgress(id ?? "");

  const [infoExpanded, setInfoExpanded] = useState(false);
  const [pendulumParams, setPendulumParams] =
    useState<PendulumParams>(PENDULUM_DEFAULTS);
  const [inclinedParams, setInclinedParams] = useState<InclinedPlaneParams>(
    INCLINED_PLANE_DEFAULTS,
  );
  const [springParams, setSpringParams] =
    useState<SpringParams>(SPRING_DEFAULTS);

  useEffect(() => {
    setSimulationState("idle");
    return () => setSimulationState("idle");
  }, [id]);

  const isRunning = simulationState === "running";
  const isPaused = simulationState === "paused";

  const handlePlayPause = useCallback(() => {
    if (isRunning) {
      setSimulationState("paused");
    } else {
      if (!isRunning && simulationState === "idle") {
        recordAttempt(id ?? "");
      }
      setSimulationState("running");
    }
  }, [isRunning, simulationState, id, recordAttempt, setSimulationState]);

  const handleReset = useCallback(() => {
    setSimulationState("idle");
    setPendulumParams(PENDULUM_DEFAULTS);
    setInclinedParams(INCLINED_PLANE_DEFAULTS);
    setSpringParams(SPRING_DEFAULTS);
  }, [setSimulationState]);

  if (!experiment) {
    return (
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.notFound}>
          <MaterialIcons
            name="error-outline"
            size={48}
            color={Colors.textMuted}
          />
          <Text style={styles.notFoundText}>Эксперимент не найден</Text>
          <Button
            label="Назад"
            onPress={() => router.back()}
            variant="outline"
          />
        </View>
      </SafeAreaView>
    );
  }

  const categoryColor = CategoryColors[experiment.category];

  const renderScene = () => {
    switch (experiment.component) {
      case "PendulumScene":
        return (
          <PendulumScene
            params={pendulumParams}
            isRunning={isRunning}
            onReset={handleReset}
          />
        );
      case "InclinedPlane":
        return (
          <InclinedPlane
            params={inclinedParams}
            isRunning={isRunning}
            onReset={handleReset}
          />
        );
      case "SpringScene":
        return (
          <SpringScene
            params={springParams}
            isRunning={isRunning}
            onReset={handleReset}
          />
        );
      default:
        return (
          <View style={styles.comingSoon}>
            <MaterialIcons
              name="construction"
              size={48}
              color={Colors.accent}
            />
            <Text style={styles.comingSoonText}>Симуляция в разработке</Text>
            <Text style={styles.comingSoonSub}>Скоро появится!</Text>
          </View>
        );
    }
  };

  const renderControls = () => {
    if (!experiment.component) return null;

    return (
      <View style={styles.controlsSection}>
        <Text style={styles.sectionTitle}>Параметры</Text>
        {experiment.component === "PendulumScene" ? (
          <>
            <ParameterSlider
              label="Длина нити"
              value={pendulumParams.length}
              min={PENDULUM_DEFAULTS.MIN_LENGTH}
              max={PENDULUM_DEFAULTS.MAX_LENGTH}
              step={0.1}
              unit="м"
              onValueChange={(v) => {
                setPendulumParams((p) => ({ ...p, length: v }));
                setSimulationState("idle");
              }}
            />
            <ParameterSlider
              label="Начальный угол"
              value={pendulumParams.angle}
              min={PENDULUM_DEFAULTS.MIN_ANGLE}
              max={PENDULUM_DEFAULTS.MAX_ANGLE}
              step={1}
              unit="°"
              accentColor={Colors.secondary}
              onValueChange={(v) => {
                setPendulumParams((p) => ({ ...p, angle: v }));
                setSimulationState("idle");
              }}
            />
          </>
        ) : experiment.component === "InclinedPlane" ? (
          <>
            <ParameterSlider
              label="Угол наклона"
              value={inclinedParams.angle}
              min={INCLINED_PLANE_DEFAULTS.MIN_ANGLE}
              max={INCLINED_PLANE_DEFAULTS.MAX_ANGLE}
              step={1}
              unit="°"
              onValueChange={(v) => {
                setInclinedParams((p) => ({ ...p, angle: v }));
                setSimulationState("idle");
              }}
            />
            <ParameterSlider
              label="Коэффициент трения"
              value={inclinedParams.friction}
              min={INCLINED_PLANE_DEFAULTS.MIN_FRICTION}
              max={INCLINED_PLANE_DEFAULTS.MAX_FRICTION}
              step={0.05}
              accentColor={Colors.secondary}
              onValueChange={(v) => {
                setInclinedParams((p) => ({ ...p, friction: v }));
                setSimulationState("idle");
              }}
            />
          </>
        ) : experiment.component === "SpringScene" ? (
          <>
            <ParameterSlider
              label="Жёсткость пружины"
              value={springParams.stiffness}
              min={SPRING_DEFAULTS.MIN_STIFFNESS}
              max={SPRING_DEFAULTS.MAX_STIFFNESS}
              step={5}
              unit="Н/м"
              onValueChange={(v) => {
                setSpringParams((p) => ({ ...p, stiffness: v }));
                setSimulationState("idle");
              }}
            />
            <ParameterSlider
              label="Масса груза"
              value={springParams.mass}
              min={SPRING_DEFAULTS.MIN_MASS}
              max={SPRING_DEFAULTS.MAX_MASS}
              step={0.1}
              unit="кг"
              accentColor={Colors.secondary}
              onValueChange={(v) => {
                setSpringParams((p) => ({ ...p, mass: v }));
                setSimulationState("idle");
              }}
            />
          </>
        ) : null}
      </View>
    );
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]}
        >
          <MaterialIcons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {experiment.title}
          </Text>
          <Badge type="category" category={experiment.category} label="" />
        </View>
        <View style={styles.headerRight}>
          <Badge
            type="difficulty"
            difficulty={experiment.difficulty}
            label=""
          />
          {experiment.isNew ? <Badge type="new" label="" /> : null}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Simulation canvas */}
        <View style={[styles.canvas, { borderColor: categoryColor.border }]}>
          {renderScene()}
        </View>

        {/* Playback controls */}
        {experiment.component ? (
          <View style={styles.playbackRow}>
            <Button
              label={
                isRunning ? "Пауза" : isPaused ? "Продолжить" : "Запустить"
              }
              onPress={handlePlayPause}
              variant={isRunning ? "outline" : "primary"}
              size="md"
              style={styles.playBtn}
            />
            <Pressable
              onPress={handleReset}
              style={({ pressed }) => [
                styles.resetBtn,
                pressed && { opacity: 0.7 },
              ]}
              accessibilityLabel="Сбросить"
            >
              <MaterialIcons
                name="replay"
                size={22}
                color={Colors.textSecondary}
              />
            </Pressable>
            <View style={styles.statusChip}>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: isRunning
                      ? Colors.success
                      : isPaused
                        ? Colors.warning
                        : Colors.textMuted,
                  },
                ]}
              />
              <Text style={styles.statusText}>
                {isRunning ? "Работает" : isPaused ? "Пауза" : "Ожидание"}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Physics formula */}
        <View style={styles.formulaCard}>
          <Text style={styles.formulaLabel}>Формула</Text>
          <Text style={styles.formulaText}>{experiment.physicsLaw}</Text>
        </View>

        {/* Parameters */}
        {renderControls()}

        {/* Collapsible info */}
        <Pressable
          onPress={() => setInfoExpanded(!infoExpanded)}
          style={[styles.infoHeader, infoExpanded && styles.infoHeaderExpanded]}
        >
          <Text style={styles.infoHeaderText}>Описание и цели</Text>
          <MaterialIcons
            name={infoExpanded ? "keyboard-arrow-up" : "keyboard-arrow-down"}
            size={22}
            color={Colors.textSecondary}
          />
        </Pressable>

        {infoExpanded ? (
          <View style={styles.infoBody}>
            <Text style={styles.infoDescription}>{experiment.description}</Text>
            <Text style={styles.objectivesTitle}>Учебные цели:</Text>
            {experiment.objectives.map((obj, i) => (
              <View key={i} style={styles.objectiveRow}>
                <View style={styles.objectiveDot} />
                <Text style={styles.objectiveText}>{obj}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {/* Progress info */}
        {progress ? (
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>Твой прогресс</Text>
            <View style={styles.progressRow}>
              <ProgStat
                icon="replay"
                label="Попыток"
                value={String(progress.attempts)}
              />
              <ProgStat
                icon="star"
                label="Балл"
                value={progress.completed ? String(progress.score) : "—"}
              />
              <ProgStat
                icon="check-circle"
                label="Статус"
                value={progress.completed ? "Готово" : "В процессе"}
                color={progress.completed ? Colors.success : Colors.warning}
              />
            </View>
          </View>
        ) : null}

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function ProgStat({
  icon,
  label,
  value,
  color,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <View style={progStyles.stat}>
      <MaterialIcons name={icon} size={18} color={color ?? Colors.accent} />
      <Text style={[progStyles.value, color ? { color } : {}]}>{value}</Text>
      <Text style={progStyles.label}>{label}</Text>
    </View>
  );
}

const progStyles = StyleSheet.create({
  stat: { flex: 1, alignItems: "center", gap: 2 },
  value: { ...Typography.titleSmall, color: Colors.accent },
  label: { ...Typography.labelSmall, color: Colors.textMuted },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },
  scroll: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.xl },
  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  headerInfo: { flex: 1, gap: 4 },
  headerTitle: { ...Typography.titleSmall, color: Colors.text },
  headerRight: { flexDirection: "row", gap: Spacing.xs },
  // Canvas
  canvas: {
    marginTop: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 300,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.md,
  },
  comingSoon: {
    alignItems: "center",
    gap: Spacing.sm,
    padding: Spacing.xl,
  },
  comingSoonText: { ...Typography.titleSmall, color: Colors.textSecondary },
  comingSoonSub: { ...Typography.bodySmall, color: Colors.textMuted },
  // Playback
  playbackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  playBtn: { flex: 1 },
  resetBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { ...Typography.labelSmall, color: Colors.textSecondary },
  // Formula
  formulaCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: "rgba(108,99,255,0.2)",
    marginBottom: Spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  formulaLabel: { ...Typography.labelSmall, color: Colors.textMuted },
  formulaText: {
    fontSize: 18,
    color: Colors.accent,
    fontFamily: "monospace",
    fontWeight: "600",
    flex: 1,
  },
  // Controls
  controlsSection: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.titleSmall,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  // Collapsible info
  infoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 2,
  },
  infoHeaderExpanded: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomColor: "transparent",
  },
  infoHeaderText: { ...Typography.labelLarge, color: Colors.text },
  infoBody: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    padding: Spacing.md,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  infoDescription: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  objectivesTitle: {
    ...Typography.labelLarge,
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  objectiveRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  objectiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accent,
    marginTop: 7,
  },
  objectiveText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    flex: 1,
  },
  // Progress card
  progressCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: Spacing.md,
  },
  progressTitle: {
    ...Typography.labelLarge,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  progressRow: { flexDirection: "row", justifyContent: "space-around" },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    padding: Spacing.xl,
  },
  notFoundText: { ...Typography.titleSmall, color: Colors.textSecondary },
});
