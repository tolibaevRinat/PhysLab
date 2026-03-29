// Powered by OnSpace.AI
import React, { useEffect, memo } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";
import Svg, {
  Path,
  Circle,
  Rect,
  Line,
  Text as SvgText,
} from "react-native-svg";
import { Colors } from "@/constants/theme";
import { SpringParams } from "@/types/experiment.types";
import { springPeriod } from "@/constants/physics";

interface SpringSceneProps {
  params: SpringParams;
  isRunning: boolean;
  onReset: () => void;
}

const W = 320;
const H = 300;
const CX = W / 2;
const MOUNT_Y = 30;
const NATURAL_LENGTH = 100;
const BOB_R = 20;

function buildSpringPath(
  x: number,
  topY: number,
  bottomY: number,
  coils: number = 8,
): string {
  const length = bottomY - topY;
  const coilHeight = length / coils;
  const amplitude = 12;
  let d = `M ${x} ${topY}`;

  for (let i = 0; i < coils; i++) {
    const y0 = topY + i * coilHeight;
    const y1 = y0 + coilHeight / 4;
    const y2 = y0 + coilHeight / 2;
    const y3 = y0 + (3 * coilHeight) / 4;
    const y4 = y0 + coilHeight;
    d += ` L ${x} ${y0}`;
    d += ` Q ${x + amplitude} ${y1}, ${x} ${y2}`;
    d += ` Q ${x - amplitude} ${y3}, ${x} ${y4}`;
  }
  d += ` L ${x} ${bottomY}`;
  return d;
}

export const SpringScene = memo(function SpringScene({
  params,
  isRunning,
}: SpringSceneProps) {
  const period = springPeriod(params.mass, params.stiffness);
  const equilibriumY = MOUNT_Y + NATURAL_LENGTH + params.mass * 3;
  const amplitude = Math.min(50, 10 + (params.mass / 2) * 15);

  const offsetY = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(offsetY);
    offsetY.value = 0;
    if (isRunning) {
      offsetY.value = withRepeat(
        withTiming(-amplitude, {
          duration: (period / 2) * 1000,
          easing: Easing.inOut(Easing.sin),
        }),
        -1,
        true,
      );
    }
  }, [isRunning, params.stiffness, params.mass]);

  const [currentOffset, setCurrentOffset] = React.useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffset(offsetY.value);
    }, 16);
    return () => clearInterval(interval);
  }, [offsetY]);

  const bobY = equilibriumY + currentOffset;
  const springBottomY = bobY - BOB_R;
  const springPath = buildSpringPath(CX, MOUNT_Y + 10, springBottomY);

  return (
    <View style={styles.container}>
      <Svg width={W} height={H}>
        {/* Mount bar */}
        <Rect
          x={CX - 40}
          y={MOUNT_Y - 10}
          width={80}
          height={14}
          rx={4}
          fill={Colors.surfaceElevated}
          stroke={Colors.border}
          strokeWidth="1.5"
        />
        <Line
          x1={CX}
          y1={MOUNT_Y + 4}
          x2={CX}
          y2={MOUNT_Y + 10}
          stroke={Colors.textSecondary}
          strokeWidth="2"
        />

        {/* Equilibrium line */}
        <Line
          x1={CX - 50}
          y1={equilibriumY}
          x2={CX + 50}
          y2={equilibriumY}
          stroke="rgba(0,200,150,0.3)"
          strokeWidth="1"
          strokeDasharray="4,4"
        />
        <SvgText
          x={CX + 54}
          y={equilibriumY + 4}
          fill={Colors.success}
          fontSize="10"
          opacity="0.7"
        >
          равн.
        </SvgText>

        {/* Spring coils */}
        <Path
          d={springPath}
          stroke={Colors.accent}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Bob */}
        <Circle
          cx={CX}
          cy={bobY}
          r={BOB_R}
          fill="rgba(108,99,255,0.2)"
          stroke={Colors.accent}
          strokeWidth="2"
        />
        <Circle
          cx={CX}
          cy={bobY}
          r={BOB_R - 6}
          fill={Colors.accent}
          opacity="0.8"
        />

        {/* Mass label */}
        <SvgText
          x={CX}
          y={bobY + 4}
          fill={Colors.white}
          fontSize="11"
          fontWeight="600"
          textAnchor="middle"
        >
          {params.mass.toFixed(1)}kg
        </SvgText>

        {/* Period info */}
        <SvgText
          x={W / 2}
          y={H - 10}
          fill={Colors.textSecondary}
          fontSize="11"
          textAnchor="middle"
        >
          {`T = ${period.toFixed(2)} с  |  k = ${params.stiffness} Н/м`}
        </SvgText>
      </Svg>
    </View>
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
