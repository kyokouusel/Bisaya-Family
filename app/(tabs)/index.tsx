import { useAuth } from "@/contexts/auth";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  function handleLogout() {
    signOut();
    router.replace("/(auth)/sign-in");
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>💪</Text>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.welcome}>
          Welcome, {user?.email ?? "bisaya slayer"}!
        </Text>
        <Text style={styles.subtitle}>You're in. Let's crush day one.</Text>

        <Pressable
          style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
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
    padding: 32,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  emoji: { fontSize: 48, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: "800", color: "#fff", marginBottom: 8 },
  welcome: { fontSize: 16, color: "#f97316", fontWeight: "600", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#94a3b8", marginBottom: 28 },
  logout: {
    backgroundColor: "#334155",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  logoutPressed: { opacity: 0.9 },
  logoutText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
