import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/contexts/authContext";
import { Button, Host, Label } from "@expo/ui/swift-ui";
import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";

export default function Account() {
  const { logout } = useContext(AuthContext);
  const handleLogout = () => {
    logout();
  };
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Account</ThemedText>
      <View style={styles.content}>
        {/* Expo UI Swift UI */}
        <Host matchContents={true}>
          <Button variant="glassProminent" onPress={handleLogout}>
          <Label title="Logout" />
          </Button>
        </Host>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    // backgroundColor: "red",
  },
});
