
import "react-native-url-polyfill/auto";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const url = process.env.EXPO_PUBLIC_SUPABASE_URL || "";
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(url && key);

// Use native storage on Android/iOS.
// Let Supabase select browser storage on web.
// During server rendering, Supabase safely falls back to memory storage.
const authOptions = {
  autoRefreshToken: true,
  persistSession: true,
  detectSessionInUrl: false,
  ...(Platform.OS === "web" ? {} : { storage: AsyncStorage }),
};

export const supabase = createClient(
  url || "https://placeholder.supabase.co",
  key || "placeholder-anon-key",
  {
    auth: authOptions,
  }
);
