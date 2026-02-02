import { useAuth } from "@/contexts/auth";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Settings() {
  const router = useRouter();
  const { signOut } = useAuth();

  function handleLogout() {
    signOut();
    router.replace("/(auth)/sign-in");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Pressable style={({ pressed }) => [styles.logout, pressed && styles.logoutPressed]} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#0f172a",
  },
  title: { fontSize: 26, fontWeight: "800", color: "#fff", marginBottom: 24 },
  logout: {
    backgroundColor: "#334155",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  logoutPressed: { opacity: 0.9 },
  logoutText: { color: "#fff", fontWeight: "700", fontSize: 15 },
});
