import { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Button } from "@/components/ui/Button";
import { signIn } from "@/hooks/use-auth";
import { COLORS } from "@/constants/colors";

export default function LoginScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    setError("");
    try {
      await signIn(email, password);
      router.replace("/(tabs)");
    } catch (e) {
      setError(t("auth.invalidCredentials"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeScreen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-6"
      >
        <View className="items-center mb-10">
          <Text className="text-4xl font-bold text-accent">PhysLab</Text>
          <Text className="text-text-secondary mt-2 text-base">
            {t("auth.login")}
          </Text>
        </View>

        <View className="gap-4">
          <TextInput
            placeholder={t("auth.email")}
            placeholderTextColor={COLORS.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-card rounded-xl px-4 py-3.5 text-text-primary text-base border border-border"
          />

          <TextInput
            placeholder={t("auth.password")}
            placeholderTextColor={COLORS.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            className="bg-card rounded-xl px-4 py-3.5 text-text-primary text-base border border-border"
          />

          {error ? (
            <Text className="text-error text-sm text-center">{error}</Text>
          ) : null}

          <Button
            title={t("auth.login")}
            onPress={handleLogin}
            loading={loading}
            disabled={!email.trim() || !password.trim()}
            className="mt-2"
          />
        </View>

        <Pressable
          onPress={() => router.push("/(auth)/register")}
          className="mt-6 items-center"
        >
          <Text className="text-text-secondary">
            {t("auth.noAccount")}{" "}
            <Text className="text-accent font-semibold">
              {t("auth.register")}
            </Text>
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeScreen>
  );
}
