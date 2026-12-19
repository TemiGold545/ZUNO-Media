import { Redirect } from "expo-router";
import { useAuth } from "../src/auth/AuthProvider";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const { session, loading } = useAuth();
  if (loading) return <View style={{ flex: 1, backgroundColor: "#090D1C", alignItems: "center", justifyContent: "center" }}><ActivityIndicator color="#A78BFA" /></View>;
  return <Redirect href={session ? "/(tabs)" : "/(auth)/welcome"} />;
}
