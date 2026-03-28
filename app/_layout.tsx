import "../global.css";
import "@/i18n";
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useAuthListener } from "@/hooks/use-auth";
import { useAuthStore } from "@/store/use-auth-store";
import { View, ActivityIndicator } from "react-native";

function AuthGate({ children }: { children: React.ReactNode }) {
  useAuthListener();
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthGate>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#0A0A0F" },
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen
            name="experiment/[id]"
            options={{ animation: "slide_from_bottom" }}
          />
        </Stack>
      </AuthGate>
    </QueryClientProvider>
  );
}
