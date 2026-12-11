import AppText from "@/components/AppText";
import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/Button";
import InputField from "@/components/InputField";
import { signInWithEmail } from "@/services/auth";
import { emailError, passwordError } from "@/utils/validation";
import { useRouter } from "expo-router";
import type { ComponentRef } from "react";
import { useRef, useState } from "react";
import { Pressable, TextInput, View } from "react-native";

type Errors = { email?: string; password?: string };

export default function Login() {
  const router = useRouter();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (busy) return;
    const next = { email: emailError(email), password: passwordError(password) };
    setErrors(next);
    setFormError(null);
    if (next.email || next.password) return;

    setBusy(true);
    const result = await signInWithEmail(email, password);
    setBusy(false);
    // On success the layout's route guard moves us into the app by itself.
    if (!result.ok) setFormError(result.message);
  };

  return (
    <AuthLayout
      barTitle="Log in"
      heading="Welcome back"
      subtitle="Log in to reorder favourites and track your deliveries."
      footerText="New here?"
      footerAction="Create account"
      onFooterAction={() => router.replace("/signup")}
    >
      <InputField
        label="Email"
        value={email}
        onChangeText={(t) => {
          setEmail(t);
          if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
        }}
        error={errors.email}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      <InputField
        label="Password"
        inputRef={passwordRef}
        value={password}
        onChangeText={(t) => {
          setPassword(t);
          if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
        }}
        error={errors.password}
        placeholder="Enter your password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />

      <Pressable
        accessibilityRole="button"
        className="h-[44px] items-end justify-center"
      >
        <AppText variant="bodyStrong" tone="brand">
          Forgot password?
        </AppText>
      </Pressable>

      {formError ? (
        <View
          accessibilityLiveRegion="polite"
          className="rounded-md bg-danger-tint px-4 py-3"
        >
          <AppText variant="bodyStrong" tone="danger">
            {formError}
          </AppText>
        </View>
      ) : null}

      <Button label="Log in" onPress={submit} loading={busy} />

      <View className="h-5 flex-row items-center gap-4">
        <View className="h-px flex-1 bg-line" />
        <AppText tone="secondary">or</AppText>
        <View className="h-px flex-1 bg-line" />
      </View>

      <Button label="Continue with phone number" variant="secondary" />
    </AuthLayout>
  );
}