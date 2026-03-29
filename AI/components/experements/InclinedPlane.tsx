// Powered by OnSpace.AI
import React, { useEffect, memo } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  Easing,
  cancelAnimation,
} from "react-native-reanimated";
import Svg, { Polygon, Rect, Text as SvgText, Line } from "react-native-svg";
import { Colors } from "@/constants/theme";
import { InclinedPlaneParams } from "@/types/experiment.types";
import { inclinedAcceleration } from "@/constants/physics";

interface InclinedPlaneProps {
  params: InclinedPlaneParams;
  isRunning: boolean;
  onReset: () => void;
}

const W = 320;
const H = 280;

export const InclinedPlane = memo(function InclinedPlane({
  params,
  isRunning,
}: InclinedPlaneProps) {
  const slideProgress = useSharedValue(0);
  const acceleration = inclinedAcceleration(params.angle, params.friction);
  const isSliding = acceleration > 0;
  const angleRad = (params.angle * Math.PI) / 180;

  // Plane geometry
  const baseX = 30;
  const baseY = H - 40;
  const planeWidth = 240;
  const planeHeight = planeWidth * Math.tan(angleRad);
  const topX = baseX;
  const topY = baseY - planeHeight;

  useEffect(() => {
    cancelAnimation(slideProgress);
    slideProgress.value = 0;
    if (isRunning && isSliding) {
      slideProgress.value = withRepeat(
        withTiming(1, {
          duration: 2500,
          easing: Easing.in(Easing.quad),
        }),
        -1,
        false,
      );
    }
  }, [isRunning, params.angle, params.friction, isSliding]);

  const [progress, setProgress] = React.useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(slideProgress.value);
    }, 16);
    return () => clearInterval(interval);
  }, [slideProgress]);

  // Block position along the slope
  const maxSlide = planeWidth * 0.75;
  const slideOffset = progress * maxSlide;
  const blockSize = 28;

  // Block center on slope
  const perpX = -Math.sin(angleRad);
  const perpY = -Math.cos(angleRad);
  const slopeX = Math.cos(angleRad);
  const slopeY = Math.sin(angleRad);

  const startX = topX + slopeX * 20 + (perpX * blockSize) / 2;
  const startY = topY + slopeY * 20 + (perpY * blockSize) / 2;

  const blockCX = startX + slopeX * slideOffset;
  const blockCY = startY + slopeY * slideOffset;

  // Block corners (rotated)
  const corners = [
    {
      x: blockCX - (slopeX * blockSize) / 2 + (perpX * blockSize) / 2,
      y: blockCY - (slopeY * blockSize) / 2 + (perpY * blockSize) / 2,
    },
    {
      x: blockCX + (slopeX * blockSize) / 2 + (perpX * blockSize) / 2,
      y: blockCY + (slopeY * blockSize) / 2 + (perpY * blockSize) / 2,
    },
    {
      x: blockCX + (slopeX * blockSize) / 2 - (perpX * blockSize) / 2,
      y: blockCY + (slopeY * blockSize) / 2 - (perpY * blockSize) / 2,
    },
    {
      x: blockCX - (slopeX * blockSize) / 2 - (perpX * blockSize) / 2,
      y: blockCY - (slopeY * blockSize) / 2 - (perpY * blockSize) / 2,
    },
  ];
  const blockPoints = corners.map((c) => `${c.x},${c.y}`).join(" ");

  return (
    <View style={styles.container}>
      <Svg width={W} height={H}>
        {/* Ground */}
        <Line
          x1={baseX}
          y1={baseY}
          x2={baseX + planeWidth + 20}
          y2={baseY}
          stroke={Colors.border}
          strokeWidth="2"
        />

        {/* Inclined plane surface */}
        <Polygon
          points={`${topX},${topY} ${topX + planeWidth},${baseY} ${baseX},${baseY}`}
          fill={Colors.surfaceElevated}
          stroke={Colors.border}
          strokeWidth="2"
        />

        {/* Angle arc indicator */}
        <SvgText
          x={baseX + 35}
          y={baseY - 12}
          fill={Colors.accent}
          fontSize="12"
          fontWeight="600"
        >
          {params.angle}°
        </SvgText>

        {/* Sliding block */}
        <Polygon
          points={blockPoints}
          fill={isSliding ? Colors.accent : Colors.success}
          stroke={Colors.white}
          strokeWidth="1.5"
          opacity="0.9"
        />

        {/* Acceleration label */}
        {isSliding ? (
          <SvgText
            x={W / 2 - 10}
            y={H - 10}
            fill={Colors.textSecondary}
            fontSize="11"
            textAnchor="middle"
          >
            {`a = ${acceleration.toFixed(2)} m/s²`}
          </SvgText>
        ) : (
          <SvgText
            x={W / 2}
            y={H - 10}
            fill={Colors.success}
            fontSize="11"
            textAnchor="middle"
          >
            Тело в покое (трение удерживает)
          </SvgText>
        )}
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
