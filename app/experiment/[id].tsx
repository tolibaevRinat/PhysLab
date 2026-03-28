import { useEffect, useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useExperiment } from "@/hooks/use-experiments";
import { useExperimentStore } from "@/store/use-experiment-store";
import { PendulumScene } from "@/components/experiments/PendulumScene";
import { InclinedPlaneScene } from "@/components/experiments/InclinedPlane";
import { SpringScene } from "@/components/experiments/SpringScene";
import {
  PENDULUM_PARAMS,
  INCLINED_PLANE_PARAMS,
  SPRING_PARAMS,
} from "@/constants/physics";
import { COLORS } from "@/constants/colors";

function ParameterSlider({
  label,
  value,
  min,
  max,
  step,
  onValueChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (v: number) => void;
}) {
  return (
    <View className="mb-3">
      <View className="flex-row justify-between mb-1">
        <Text className="text-text-secondary text-sm">{label}</Text>
        <Text className="text-text-primary text-sm font-medium">
          {value.toFixed(step < 1 ? 1 : 0)}
        </Text>
      </View>
      <Slider
        value={value}
        minimumValue={min}
        maximumValue={max}
        step={step}
        onValueChange={onValueChange}
        minimumTrackTintColor={COLORS.accent}
        maximumTrackTintColor={COLORS.border}
        thumbTintColor={COLORS.accent}
      />
    </View>
  );
}

export default function ExperimentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const experiment = useExperiment(id);
  const { simulationState, play, pause, reset } = useExperimentStore();
  const [showDescription, setShowDescription] = useState(false);

  // Pendulum params
  const [pendulumLength, setPendulumLength] = useState<number>(PENDULUM_PARAMS.lengthDefault);
  const [pendulumAngle, setPendulumAngle] = useState<number>(PENDULUM_PARAMS.angleDefault);

  // Inclined plane params
  const [planeAngle, setPlaneAngle] = useState<number>(INCLINED_PLANE_PARAMS.angleDefault);
  const [planeFriction, setPlaneFriction] = useState<number>(INCLINED_PLANE_PARAMS.frictionDefault);

  // Spring params
  const [springStiffness, setSpringStiffness] = useState<number>(SPRING_PARAMS.stiffnessDefault);
  const [springMass, setSpringMass] = useState<number>(SPRING_PARAMS.massDefault);

  useEffect(() => {
    return () => {
      reset();
    };
  }, [reset]);

  if (!experiment) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-text-secondary">{t("common.error")}</Text>
      </View>
    );
  }

  const isPlaying = simulationState === "playing";
  const { component: sceneComponent, titleKey, descriptionKey } = experiment;

  function handlePlayPause() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function handleReset() {
    reset();
  }

  function renderScene() {
    switch (sceneComponent) {
      case "PendulumScene":
        return (
          <PendulumScene
            length={pendulumLength}
            initialAngle={pendulumAngle}
            isPlaying={isPlaying}
          />
        );
      case "InclinedPlane":
        return (
          <InclinedPlaneScene
            angle={planeAngle}
            friction={planeFriction}
            isPlaying={isPlaying}
          />
        );
      case "SpringScene":
        return (
          <SpringScene
            stiffness={springStiffness}
            mass={springMass}
            isPlaying={isPlaying}
          />
        );
      default:
        return (
          <View className="flex-1 items-center justify-center bg-card rounded-2xl mx-4">
            <Ionicons name="construct-outline" size={48} color={COLORS.textSecondary} />
            <Text className="text-text-secondary mt-3 text-base">
              {t("common.comingSoon")}
            </Text>
          </View>
        );
    }
  }

  function renderControls() {
    switch (sceneComponent) {
      case "PendulumScene":
        return (
          <>
            <ParameterSlider
              label={t("experiment.length")}
              value={pendulumLength}
              min={PENDULUM_PARAMS.lengthMin}
              max={PENDULUM_PARAMS.lengthMax}
              step={0.1}
              onValueChange={setPendulumLength}
            />
            <ParameterSlider
              label={t("experiment.angle")}
              value={pendulumAngle}
              min={PENDULUM_PARAMS.angleMin}
              max={PENDULUM_PARAMS.angleMax}
              step={1}
              onValueChange={setPendulumAngle}
            />
          </>
        );
      case "InclinedPlane":
        return (
          <>
            <ParameterSlider
              label={t("experiment.angle")}
              value={planeAngle}
              min={INCLINED_PLANE_PARAMS.angleMin}
              max={INCLINED_PLANE_PARAMS.angleMax}
              step={1}
              onValueChange={setPlaneAngle}
            />
            <ParameterSlider
              label={t("experiment.friction")}
              value={planeFriction}
              min={INCLINED_PLANE_PARAMS.frictionMin}
              max={INCLINED_PLANE_PARAMS.frictionMax}
              step={0.05}
              onValueChange={setPlaneFriction}
            />
          </>
        );
      case "SpringScene":
        return (
          <>
            <ParameterSlider
              label={t("experiment.stiffness")}
              value={springStiffness}
              min={SPRING_PARAMS.stiffnessMin}
              max={SPRING_PARAMS.stiffnessMax}
              step={5}
              onValueChange={setSpringStiffness}
            />
            <ParameterSlider
              label={t("experiment.mass")}
              value={springMass}
              min={SPRING_PARAMS.massMin}
              max={SPRING_PARAMS.massMax}
              step={0.1}
              onValueChange={setSpringMass}
            />
          </>
        );
      default:
        return null;
    }
  }

  return (
    <View className="flex-1 bg-background">
      {/* Back button */}
      <Pressable
        onPress={() => router.back()}
        className="absolute top-14 left-4 z-10 w-10 h-10 rounded-full bg-card/80 items-center justify-center"
      >
        <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Title */}
      <View className="absolute top-14 left-16 right-4 z-10">
        <Text className="text-lg font-bold text-text-primary">
          {t(titleKey)}
        </Text>
      </View>

      {/* 3D Scene */}
      <View className="flex-1 mt-24 mb-0">{renderScene()}</View>

      {/* Control panel */}
      <View className="bg-card rounded-t-3xl px-5 pt-5 pb-8">
        {/* Description toggle */}
        {sceneComponent && (
          <Pressable
            onPress={() => setShowDescription(!showDescription)}
            className="flex-row items-center justify-between mb-3"
          >
            <Text className="text-text-primary font-semibold">
              {t("experiment.description")}
            </Text>
            <Ionicons
              name={showDescription ? "chevron-up" : "chevron-down"}
              size={20}
              color={COLORS.textSecondary}
            />
          </Pressable>
        )}

        {showDescription && (
          <Text className="text-text-secondary text-sm mb-4 leading-5">
            {t(descriptionKey)}
          </Text>
        )}

        {/* Parameters */}
        {sceneComponent && (
          <View className="mb-3">
            <Text className="text-text-primary font-semibold mb-2">
              {t("experiment.parameters")}
            </Text>
            {renderControls()}
          </View>
        )}

        {/* Control buttons */}
        {sceneComponent && (
          <View className="flex-row gap-3">
            <Pressable
              onPress={handlePlayPause}
              className="flex-1 bg-accent rounded-xl py-3 items-center flex-row justify-center gap-2"
            >
              <Ionicons
                name={isPlaying ? "pause" : "play"}
                size={20}
                color="#FFFFFF"
              />
              <Text className="text-white font-semibold">
                {isPlaying ? t("experiment.pause") : t("experiment.start")}
              </Text>
            </Pressable>
            <Pressable
              onPress={handleReset}
              className="bg-card border border-border rounded-xl px-4 py-3 items-center justify-center"
            >
              <Ionicons name="refresh" size={20} color={COLORS.textSecondary} />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
