import { View, Text } from "react-native";

type BadgeVariant = "default" | "success" | "accent" | "error";

interface BadgeProps {
  text: string;
  variant?: BadgeVariant;
  className?: string;
}

const bgStyles: Record<BadgeVariant, string> = {
  default: "bg-card",
  success: "bg-success/20",
  accent: "bg-accent/20",
  error: "bg-error/20",
};

const textColorStyles: Record<BadgeVariant, string> = {
  default: "text-text-secondary",
  success: "text-success",
  accent: "text-accent",
  error: "text-error",
};

export function Badge({ text, variant = "default", className = "" }: BadgeProps) {
  return (
    <View className={`rounded-full px-2.5 py-1 ${bgStyles[variant]} ${className}`}>
      <Text className={`text-xs font-medium ${textColorStyles[variant]}`}>
        {text}
      </Text>
    </View>
  );
}
