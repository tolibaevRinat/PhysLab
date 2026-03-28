import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeScreen } from "@/components/layout/SafeScreen";
import { Button } from "@/components/ui/Button";
import { signUp } from "@/hooks/use-auth";
import { COLORS } from "@/constants/colors";

export default function RegisterScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [grade, setGrade] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister() {
    if (!email.trim() || !password.trim() || !fullName.trim()) return;
    setLoading(true);
    setError("");
    try {
      await signUp(email, password, fullName, schoolName, parseInt(grade) || 0);
      router.replace("/(tabs)");
    } catch (e) {
      setError(t("auth.registerError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeScreen>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-6 py-10"
          keyboardShouldPersistTaps="handled"
        >
          <View className="items-center mb-10">
            <Text className="text-4xl font-bold text-accent">PhysLab</Text>
            <Text className="text-text-secondary mt-2 text-base">
              {t("auth.register")}
            </Text>
          </View>

          <View className="gap-4">
            <TextInput
              placeholder={t("auth.fullName")}
              placeholderTextColor={COLORS.textSecondary}
              value={fullName}
              onChangeText={setFullName}
              className="bg-card rounded-xl px-4 py-3.5 text-text-primary text-base border border-border"
            />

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

            <TextInput
              placeholder={t("auth.schoolName")}
              placeholderTextColor={COLORS.textSecondary}
              value={schoolName}
              onChangeText={setSchoolName}
              className="bg-card rounded-xl px-4 py-3.5 text-text-primary text-base border border-border"
            />

            <TextInput
              placeholder={t("auth.grade")}
              placeholderTextColor={COLORS.textSecondary}
              value={grade}
              onChangeText={setGrade}
              keyboardType="number-pad"
              className="bg-card rounded-xl px-4 py-3.5 text-text-primary text-base border border-border"
            />

            {error ? (
              <Text className="text-error text-sm text-center">{error}</Text>
            ) : null}

            <Button
              title={t("auth.register")}
              onPress={handleRegister}
              loading={loading}
              disabled={!email.trim() || !password.trim() || !fullName.trim()}
              className="mt-2"
            />
          </View>

          <Pressable
            onPress={() => router.back()}
            className="mt-6 items-center"
          >
            <Text className="text-text-secondary">
              {t("auth.hasAccount")}{" "}
              <Text className="text-accent font-semibold">
                {t("auth.login")}
              </Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeScreen>
  );
}
