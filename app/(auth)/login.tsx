
import { useState } from "react";
import { Link, router } from "expo-router";
import {
  Text,
  TextInput,
  Pressable,
  StyleSheet
} from "react-native";
import { Screen } from "../../src/components/Screen";
import {
  supabase,
  isSupabaseConfigured
} from "../../src/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function submit() {
    setErrorMessage("");

    if (!email.trim() || !password) {
      setErrorMessage("Please enter your email and password.");
      return;
    }

    if (!isSupabaseConfigured) {
      setErrorMessage("Supabase is not configured. Please try again later.");
      return;
    }

    setBusy(true);
    let timer: ReturnType<typeof setTimeout> | undefined;

    try {
      const result = await Promise.race([
        supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        }),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error(
              "Sign-in timed out. Check your internet connection and try again."
            )),
            20000
          );
        })
      ]);

      if (result.error) {
        setErrorMessage(result.error.message);
        return;
      }

      router.replace("/(tabs)/discover");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      if (timer) clearTimeout(timer);
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Link href="/(auth)/welcome" style={s.back}>
        ← Back
      </Link>

      <Text style={s.logo}>ZUNO</Text>
      <Text style={s.title}>Welcome back</Text>
      <Text style={s.sub}>Log in to continue to your world.</Text>

      <TextInput
        style={s.input}
        placeholder="Email address"
        placeholderTextColor="#778099"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={s.input}
        placeholder="Password"
        placeholderTextColor="#778099"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {errorMessage ? (
        <Text style={s.error}>{errorMessage}</Text>
      ) : null}

      <Pressable
        style={[s.button, busy && { opacity: 0.6 }]}
        onPress={submit}
        disabled={busy}
      >
        <Text style={s.buttonText}>
          {busy ? "Signing in..." : "Sign in"}
        </Text>
      </Pressable>

      <Link href="/(auth)/signup" style={s.link}>
        New to ZUNO? Create an account
      </Link>
    </Screen>
  );
}

const s = StyleSheet.create({
  back: { color: "#A78BFA", marginBottom: 35 },
  logo: {
    color: "white", fontSize: 25,
    fontWeight: "900", letterSpacing: 4
  },
  title: {
    color: "white", fontSize: 30,
    fontWeight: "800", marginTop: 35
  },
  sub: {
    color: "#9CA3B8", marginTop: 8, marginBottom: 28
  },
  input: {
    backgroundColor: "#171D30",
    borderWidth: 1, borderColor: "#29314A",
    borderRadius: 13, padding: 16,
    color: "white", marginBottom: 14
  },
  error: {
    color: "#FCA5A5", marginBottom: 14, lineHeight: 21
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 17, borderRadius: 13,
    alignItems: "center", marginTop: 8
  },
  buttonText: { color: "white", fontWeight: "800" },
  link: {
    color: "#C4B5FD", textAlign: "center", marginTop: 24
  }
});
