import { LOGO_SOURCE } from "@/constants/assets";
import { useAuth } from "@/contexts/auth";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function SignUp() {
  const router = useRouter();
  const { signUp, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleSignUp() {
    await signUp(email.trim() || "user", password);
    router.replace("/(tabs)");
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoWrap}>
          <Image source={LOGO_SOURCE} style={styles.logo} resizeMode="contain" />
          <Text style={styles.appName}>30 Days Abs Workout</Text>
        </View>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.hint}>Join and get started</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#64748b"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#64748b"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#64748b"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          style={styles.input}
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            isLoading && styles.buttonDisabled,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSignUp}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Create Account</Text>
          )}
        </Pressable>

        <Link href="/(auth)/sign-in" style={styles.link} asChild>
          <Pressable style={({ pressed }) => pressed && { opacity: 0.8 }}>
            <Text style={styles.linkText}>Already have an account? Sign In</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0f172a",
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 28,
    borderWidth: 1,
    borderColor: "#334155",
  },
  logoWrap: { alignItems: "center", marginBottom: 20 },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 18,
  },
  appName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f97316",
    marginTop: 12,
    letterSpacing: 0.5,
  },
  title: { fontSize: 24, fontWeight: "700", color: "#fff", marginBottom: 4 },
  hint: { fontSize: 14, color: "#94a3b8", marginBottom: 24 },
  input: {
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "#0f172a",
  },
  button: {
    backgroundColor: "#f97316",
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonPressed: { opacity: 0.9 },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "700", fontSize: 16 },
  link: { marginTop: 20, alignSelf: "center" },
  linkText: { color: "#94a3b8", fontSize: 14 },
});
