import { Pressable, Text, ActivityIndicator } from "react-native";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-accent",
  secondary: "bg-card border border-accent",
  ghost: "bg-transparent",
};

const textStyles: Record<ButtonVariant, string> = {
  primary: "text-white font-semibold",
  secondary: "text-accent font-semibold",
  ghost: "text-accent",
};

export function Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  className = "",
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={`rounded-xl px-6 py-3.5 items-center justify-center ${variantStyles[variant]} ${
        disabled ? "opacity-50" : ""
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "#FFFFFF" : "#6C63FF"} />
      ) : (
        <Text className={`text-base ${textStyles[variant]}`}>{title}</Text>
      )}
    </Pressable>
  );
}
