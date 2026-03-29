// Powered by OnSpace.AI
export const Colors = {
  background: "#0A0A0F",
  surface: "#13131A",
  surfaceElevated: "#1A1A24",
  border: "#2A2A3A",
  accent: "#6C63FF",
  accentLight: "rgba(108, 99, 255, 0.15)",
  accentGlow: "rgba(108, 99, 255, 0.3)",
  secondary: "#00D4FF",
  secondaryLight: "rgba(0, 212, 255, 0.15)",
  text: "#FFFFFF",
  textSecondary: "#8B8B9E",
  textMuted: "#555570",
  success: "#00C896",
  successLight: "rgba(0, 200, 150, 0.15)",
  error: "#FF4757",
  errorLight: "rgba(255, 71, 87, 0.15)",
  warning: "#FFA502",
  warningLight: "rgba(255, 165, 2, 0.15)",
  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(10, 10, 15, 0.8)",
};

export const CategoryColors: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  mechanics: {
    bg: "rgba(108, 99, 255, 0.15)",
    text: "#6C63FF",
    border: "rgba(108, 99, 255, 0.3)",
  },
  electricity: {
    bg: "rgba(255, 165, 2, 0.15)",
    text: "#FFA502",
    border: "rgba(255, 165, 2, 0.3)",
  },
  optics: {
    bg: "rgba(0, 212, 255, 0.15)",
    text: "#00D4FF",
    border: "rgba(0, 212, 255, 0.3)",
  },
  thermodynamics: {
    bg: "rgba(255, 71, 87, 0.15)",
    text: "#FF4757",
    border: "rgba(255, 71, 87, 0.3)",
  },
};

export const DifficultyColors: Record<string, { bg: string; text: string }> = {
  easy: { bg: "rgba(0, 200, 150, 0.15)", text: "#00C896" },
  medium: { bg: "rgba(255, 165, 2, 0.15)", text: "#FFA502" },
  hard: { bg: "rgba(255, 71, 87, 0.15)", text: "#FF4757" },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const Typography = {
  displayLarge: {
    fontSize: 28,
    fontWeight: "700" as const,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontSize: 24,
    fontWeight: "700" as const,
    letterSpacing: -0.3,
  },
  titleLarge: { fontSize: 20, fontWeight: "600" as const },
  titleMedium: { fontSize: 18, fontWeight: "600" as const },
  titleSmall: { fontSize: 16, fontWeight: "600" as const },
  bodyLarge: { fontSize: 16, fontWeight: "400" as const, lineHeight: 24 },
  bodyMedium: { fontSize: 14, fontWeight: "400" as const, lineHeight: 20 },
  bodySmall: { fontSize: 12, fontWeight: "400" as const, lineHeight: 18 },
  labelLarge: { fontSize: 14, fontWeight: "600" as const },
  labelMedium: { fontSize: 12, fontWeight: "600" as const },
  labelSmall: { fontSize: 11, fontWeight: "500" as const },
};

export const Shadow = {
  sm: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};
