import { useAuth } from "@/contexts/auth";
import { Redirect } from "expo-router";

export default function Index() {
  const { user } = useAuth();
  if (user) return <Redirect href="/(tabs)" />;
  return <Redirect href="/(auth)/sign-in" />;
}
