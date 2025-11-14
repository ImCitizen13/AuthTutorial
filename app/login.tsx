import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AuthContext } from "@/contexts/authContext";
import {
    Button,
    Host,
    SecureField,
    TextField,
    VStack,
} from "@expo/ui/swift-ui";
import React, { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const handleLogin = () => {
    // if (email && password) {
    login();
    // }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Welcome Back
        </ThemedText>
        <ThemedText type="default" style={styles.subtitle}>
          Sign in to continue
        </ThemedText>
        <View style={styles.content}>
          <Host matchContents={true}>
            <VStack spacing={16}>
              <TextField
                placeholder="Email"
                defaultValue={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />

              <SecureField
                placeholder="Password"
                defaultValue={password}
                onChangeText={setPassword}
                keyboardType="default"
              />

              <Button onPress={handleLogin} variant="glassProminent">
                Login
              </Button>
            </VStack>
          </Host>
        </View>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    textAlign: "center",
    opacity: 0.7,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
});
