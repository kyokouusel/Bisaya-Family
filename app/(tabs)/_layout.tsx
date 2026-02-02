import { useAuth } from "@/contexts/auth";
import { Redirect, Stack } from "expo-router";

export default function TabsLayout() {
  const { user } = useAuth();
  if (!user) return <Redirect href="/(auth)/sign-in" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
