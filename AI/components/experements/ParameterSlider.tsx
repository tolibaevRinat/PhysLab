// Powered by OnSpace.AI
import React, { memo, useCallback, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Dimensions } from "react-native";
import { Colors, Spacing, Typography, BorderRadius } from "@/constants/theme";

interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onValueChange: (value: number) => void;
  accentColor?: string;
}

const TRACK_WIDTH = Dimensions.get("window").width - 96;

export const ParameterSlider = memo(function ParameterSlider({
  label,
  value,
  min,
  max,
  step = 0.1,
  unit = "",
  onValueChange,
  accentColor,
}: ParameterSliderProps) {
  const accent = accentColor ?? Colors.accent;
  const progress = (value - min) / (max - min);
  const fillWidth = Math.max(0, Math.min(1, progress)) * TRACK_WIDTH;

  const [dragging, setDragging] = useState(false);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant: () => setDragging(true),
    onPanResponderMove: (_, gestureState) => {
      const ratio = Math.max(0, Math.min(1, gestureState.moveX / TRACK_WIDTH));
      const rawValue = min + ratio * (max - min);
      const stepped = Math.round(rawValue / step) * step;
      const clamped = Math.max(
        min,
        Math.min(max, parseFloat(stepped.toFixed(2))),
      );
      onValueChange(clamped);
    },
    onPanResponderRelease: () => setDragging(false),
    onPanResponderTerminate: () => setDragging(false),
  });

  const displayValue = Number.isInteger(step)
    ? Math.round(value).toString()
    : value.toFixed(step < 0.1 ? 2 : 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <View
          style={[
            styles.valueChip,
            { backgroundColor: `${accent}20`, borderColor: `${accent}40` },
          ]}
        >
          <Text style={[styles.value, { color: accent }]}>
            {displayValue}
            {unit ? ` ${unit}` : ""}
          </Text>
        </View>
      </View>

      <View style={styles.trackContainer} {...panResponder.panHandlers}>
        <View style={[styles.track, { width: TRACK_WIDTH }]}>
          <View
            style={[styles.fill, { width: fillWidth, backgroundColor: accent }]}
          />
        </View>
        <View
          style={[
            styles.thumb,
            {
              left: fillWidth - 10,
              backgroundColor: accent,
              shadowColor: accent,
              transform: [{ scale: dragging ? 1.3 : 1 }],
            },
          ]}
        />
      </View>

      <View style={styles.range}>
        <Text style={styles.rangeText}>
          {min}
          {unit ? ` ${unit}` : ""}
        </Text>
        <Text style={styles.rangeText}>
          {max}
          {unit ? ` ${unit}` : ""}
        </Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  label: {
    ...Typography.labelLarge,
    color: Colors.text,
  },
  valueChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
    fontFamily: "monospace",
  },
  trackContainer: {
    height: 32,
    justifyContent: "center",
    position: "relative",
  },
  track: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 2,
  },
  thumb: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    top: 6,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 4,
  },
  range: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  rangeText: {
    ...Typography.labelSmall,
    color: Colors.textMuted,
  },
});
