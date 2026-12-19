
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

export default function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function submit() {
    setErrorMessage("");
    setSuccessMessage("");

    if (!name.trim() || !username.trim() || !email.trim() ||
        password.length < 8) {
      setErrorMessage(
        "Complete all fields. Your password must have at least 8 characters."
      );
      return;
    }

    if (!isSupabaseConfigured) {
      setErrorMessage("Supabase is not configured correctly.");
      return;
    }

    setBusy(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          emailRedirectTo: "https://zuno-a7gf.onrender.com",
          data: {
            display_name: name.trim(),
            username: username.trim().toLowerCase()
          }
        }
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.session) {
        router.replace("/(tabs)/discover");
        return;
      }

      setSuccessMessage(
        "Your registration request was accepted. Please check your email and confirm your account before signing in."
      );

    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <Link href="/(auth)/welcome" style={s.back}>
        ← Back
      </Link>

      <Text style={s.logo}>ZUNO</Text>
      <Text style={s.title}>Join the community</Text>
      <Text style={s.sub}>
        Create your ZUNO account and connect with the world.
      </Text>

      <TextInput
        style={s.input}
        placeholder="Full name"
        placeholderTextColor="#778099"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={s.input}
        placeholder="Username"
        placeholderTextColor="#778099"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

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
        placeholder="Password (at least 8 characters)"
        placeholderTextColor="#778099"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {errorMessage ? (
        <Text style={s.error}>{errorMessage}</Text>
      ) : null}

      {successMessage ? (
        <Text style={s.success}>{successMessage}</Text>
      ) : null}

      <Pressable
        style={[s.button, busy && { opacity: 0.6 }]}
        onPress={submit}
        disabled={busy}
      >
        <Text style={s.buttonText}>
          {busy ? "Creating account..." : "Create account"}
        </Text>
      </Pressable>

      <Link href="/(auth)/login" style={s.link}>
        Already a member? Log in
      </Link>
    </Screen>
  );
}

const s = StyleSheet.create({
  back: {
    color: "#A78BFA",
    marginBottom: 28
  },
  logo: {
    color: "white",
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: 4
  },
  title: {
    color: "white",
    fontSize: 29,
    fontWeight: "800",
    marginTop: 25
  },
  sub: {
    color: "#9CA3B8",
    marginTop: 8,
    marginBottom: 24
  },
  input: {
    backgroundColor: "#171D30",
    borderWidth: 1,
    borderColor: "#29314A",
    borderRadius: 13,
    padding: 16,
    color: "white",
    marginBottom: 12
  },
  error: {
    color: "#FCA5A5",
    marginBottom: 14
  },
  success: {
    color: "#86EFAC",
    marginBottom: 14,
    lineHeight: 22
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 8
  },
  buttonText: {
    color: "white",
    fontWeight: "800"
  },
  link: {
    color: "#C4B5FD",
    textAlign: "center",
    marginTop: 24
  }
});
