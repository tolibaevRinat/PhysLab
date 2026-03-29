// Powered by OnSpace.AI
import React, { useEffect, useRef, memo } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  cancelAnimation,
  useDerivedValue,
} from "react-native-reanimated";
import Svg, { Line, Circle, G } from "react-native-svg";
import { Colors } from "@/constants/theme";
import { PendulumParams } from "@/types/experiment.types";
import { PHYSICS, pendulumPeriod } from "@/constants/physics";

interface PendulumSceneProps {
  params: PendulumParams;
  isRunning: boolean;
  onReset: () => void;
}

const CANVAS_WIDTH = 320;
const CANVAS_HEIGHT = 300;
const PIVOT_X = CANVAS_WIDTH / 2;
const PIVOT_Y = 50;
const PIXELS_PER_METER = 100;

export const PendulumScene = memo(function PendulumScene({
  params,
  isRunning,
}: PendulumSceneProps) {
  const angleRad = useSharedValue(0);
  const period = pendulumPeriod(params.length);
  const maxAngleRad = (params.angle * Math.PI) / 180;
  const ropeLength = params.length * PIXELS_PER_METER;

  useEffect(() => {
    cancelAnimation(angleRad);
    angleRad.value = maxAngleRad;
    if (isRunning) {
      angleRad.value = withRepeat(
        withTiming(-maxAngleRad, {
          duration: (period / 2) * 1000,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true,
      );
    }
  }, [isRunning, params.length, params.angle]);

  const bobX = useDerivedValue(
    () => PIVOT_X + Math.sin(angleRad.value) * ropeLength,
    [ropeLength],
  );
  const bobY = useDerivedValue(
    () => PIVOT_Y + Math.cos(angleRad.value) * ropeLength,
    [ropeLength],
  );

  const AnimatedG = Animated.createAnimatedComponent(G);

  return (
    <View style={styles.container}>
      <Svg width={CANVAS_WIDTH} height={CANVAS_HEIGHT}>
        {/* Background grid */}
        <Line
          x1="0"
          y1={PIVOT_Y}
          x2={CANVAS_WIDTH}
          y2={PIVOT_Y}
          stroke={Colors.border}
          strokeWidth="1"
          strokeDasharray="4,4"
        />

        {/* Pivot mount */}
        <Circle
          cx={PIVOT_X}
          cy={PIVOT_Y}
          r={8}
          fill={Colors.surfaceElevated}
          stroke={Colors.accent}
          strokeWidth="2"
        />
        <Circle cx={PIVOT_X} cy={PIVOT_Y} r={3} fill={Colors.accent} />

        {/* Rope and bob - animated */}
        <AnimatedRope
          pivotX={PIVOT_X}
          pivotY={PIVOT_Y}
          bobX={bobX}
          bobY={bobY}
        />
      </Svg>
    </View>
  );
});

const AnimatedRope = memo(function AnimatedRope({
  pivotX,
  pivotY,
  bobX,
  bobY,
}: {
  pivotX: number;
  pivotY: number;
  bobX: Animated.SharedValue<number>;
  bobY: Animated.SharedValue<number>;
}) {
  const ropeStyle = useAnimatedStyle(() => ({}));
  // Use derived values for SVG rendering
  const [bx, setBx] = React.useState(pivotX);
  const [by, setBy] = React.useState(pivotY + 100);

  useEffect(() => {
    const interval = setInterval(() => {
      setBx(bobX.value);
      setBy(bobY.value);
    }, 16);
    return () => clearInterval(interval);
  }, [bobX, bobY]);

  return (
    <>
      <Line
        x1={pivotX}
        y1={pivotY}
        x2={bx}
        y2={by}
        stroke={Colors.textSecondary}
        strokeWidth="2"
      />
      {/* Trajectory arc hint */}
      <Circle
        cx={bx}
        cy={by}
        r={22}
        fill="rgba(108, 99, 255, 0.15)"
        stroke={Colors.accent}
        strokeWidth="2"
      />
      <Circle cx={bx} cy={by} r={8} fill={Colors.accent} />
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
    borderRadius: 12,
    overflow: "hidden",
  },
});
