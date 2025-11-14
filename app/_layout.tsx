import { AuthProvider } from "@/contexts/authContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useLocalAuthentication } from "@/hooks/useLocalAuthentication";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Appearance } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState<"light" | "dark">(
    colorScheme === "dark" ? "dark" : "light"
  );
  Appearance.setColorScheme(theme);
  useLocalAuthentication();
  return (
    <AuthProvider>
      <ThemeProvider value={theme === "dark" ? DarkTheme : DefaultTheme}>
        {/* <TouchableOpacity
          style={{
            position: "absolute",
            top: 50,
            right: 20,
            zIndex: 1000,
            // backgroundColor: "red",
          }}
          onPress={() => {
            setTheme(theme === "light" ? "dark" : "light");
          }}
        >
          <MaterialIcons
            name={theme === "light" ? "dark-mode" : "light-mode"}
            size={24}
            color={theme === "dark" ? "white" : "black"}
          />
        </TouchableOpacity> */}
        <Stack>
          <Stack.Screen name="(protected)" options={{ headerShown: false, animation: "none" }} />
          <Stack.Screen name="login" options={{ headerShown: true, animation: "none" }} />
          <StatusBar style="auto" />
        </Stack>
      </ThemeProvider>
    </AuthProvider>
  );
}
