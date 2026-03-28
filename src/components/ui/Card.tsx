import { Pressable, View } from "react-native";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  className?: string;
}

export function Card({ children, onPress, className = "" }: CardProps) {
  const Wrapper = onPress ? Pressable : View;

  return (
    <Wrapper
      onPress={onPress}
      className={`bg-card rounded-2xl p-4 ${className}`}
    >
      {children}
    </Wrapper>
  );
}
