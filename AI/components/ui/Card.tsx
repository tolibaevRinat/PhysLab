// Powered by OnSpace.AI
import React, { memo } from "react";
import { Pressable, View, StyleSheet, ViewStyle } from "react-native";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  elevated?: boolean;
  glowing?: boolean;
}

export const Card = memo(function Card({
  children,
  onPress,
  style,
  elevated = false,
  glowing = false,
}: CardProps) {
  const containerStyle = [
    styles.card,
    elevated && styles.elevated,
    glowing && styles.glowing,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [containerStyle, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{children}</View>;
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  elevated: {
    backgroundColor: Colors.surfaceElevated,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  glowing: {
    borderColor: "rgba(108, 99, 255, 0.3)",
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
});
