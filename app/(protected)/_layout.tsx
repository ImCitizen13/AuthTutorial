import { AuthContext } from "@/contexts/authContext";
import { Redirect, Stack } from "expo-router";
import { useContext } from "react";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function ProtectedLayout() {
  const { isReady, isLoggedIn } = useContext(AuthContext);

  if (!isReady) {
    return null;
  }
  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="modal"
        options={{ presentation: "modal", title: "Modal" }}
      />
    </Stack>
  );
}
