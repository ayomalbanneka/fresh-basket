import AppText from "@/components/AppText";
import AuthLayout from "@/components/AuthLayout";
import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import InputField, { type InputRef } from "@/components/InputField";
import { signUpWithEmail } from "@/services/auth";
import {
    emailError,
    nameError,
    newPasswordError,
} from "@/utils/validation";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { View } from "react-native";


type Errors = {
    name?: string;
    email?: string;
    password?: string;
    terms?: string;
};

export default function Signup() {
    const router = useRouter();
    const emailRef = useRef<InputRef>(null);
    const passwordRef = useRef<InputRef>(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agreed, setAgreed] = useState(false);
    const [errors, setErrors] = useState<Errors>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const clear = (key: keyof Errors) =>
        setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));

    const submit = async () => {
        if (busy) return;
        const next: Errors = {
            name: nameError(name),
            email: emailError(email),
            password: newPasswordError(password),
            terms: agreed ? undefined : "Agree to the terms to continue",
        };
        setErrors(next);
        setFormError(null);
        if (next.name || next.email || next.password || next.terms) return;

        setBusy(true);
        const result = await signUpWithEmail(name, email, password);
        setBusy(false);
        if (!result.ok) setFormError(result.message);
    };

    return (
        <AuthLayout
            barTitle="Create account"
            heading="Join Fresh Basket"
            subtitle="Create an account to save addresses and order in two taps."
            footerText="Already have an account?"
            footerAction="Log in"
            onFooterAction={() => router.replace("/login")}
        >
            <InputField
                label="Full name"
                value={name}
                onChangeText={(t) => {
                    setName(t);
                    clear("name");
                }}
                error={errors.name}
                placeholder="Enter your full name"
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => emailRef.current?.focus()}
            />

            <InputField
                label="Email"
                inputRef={emailRef}
                value={email}
                onChangeText={(t) => {
                    setEmail(t);
                    clear("email");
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
                    clear("password");
                }}
                error={errors.password}
                placeholder="Enter a password"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="done"
            />

            <View>
                <Checkbox
                    checked={agreed}
                    onChange={(v) => {
                        setAgreed(v);
                        clear("terms");
                    }}
                    error={Boolean(errors.terms)}
                >
                    I agree to the Terms and Privacy Policy
                </Checkbox>
                {errors.terms ? (
                    <AppText variant="caption" tone="danger">
                        {errors.terms}
                    </AppText>
                ) : null}
            </View>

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

            <Button label="Create account" onPress={submit} loading={busy} />
        </AuthLayout>
    );
}