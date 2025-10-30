import "@expo/metro-runtime";
import { ClerkProvider, ClerkLoaded } from "@clerk/clerk-expo";
import { Slot } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import * as SecureStore from "expo-secure-store";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { NetworkProvider } from "../lib/NetworkContext";
import { initDatabase } from "../lib/database";
import { useEffect } from "react";
import { LogBox } from 'react-native';

// Token handling for Clerk
const tokenCache = {
  async getToken(key: string) {
    try {
      return SecureStore.getItemAsync(key);
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      return SecureStore.setItemAsync(key, value);
    } catch (err) {
      return;
    }
  },
};

const CLERK_PUBLISHABLE_KEY =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ||
  "pk_test_Y2xpbWJpbmctaW5zZWN0LTc1LmNsZXJrLmFjY291bnRzLmRldiQ";

// This is your main layout handling authentication and navigation
function InitialLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    initDatabase();
  }, []);
  LogBox.ignoreLogs([
  'Require cycle:',
]);

  // Show nothing (or splash) while Clerk is loading
  if (!isLoaded) return null; // Or <LoadingScreen />

  // If user is NOT signed in, load auth screens (handled by expo-router routes in (auth))
  if (!isSignedIn) {
    // Route to /auth/sign-in in your router config (handled by Slot)
    return <Slot />;
  }

  // If signed in, show main app (e.g., dashboard/todos/groups/tabs)
  return <Slot />;
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} tokenCache={tokenCache}>
      <ClerkLoaded>
        <NetworkProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar style="auto" />
            <InitialLayout />
          </GestureHandlerRootView>
        </NetworkProvider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
