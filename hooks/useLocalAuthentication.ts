import * as LocalAuthentication from "expo-local-authentication";

export const useLocalAuthentication = async () => {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  if(!hasHardware) {
    return;
  }
  const enrolled = await LocalAuthentication.isEnrolledAsync();

  if (!enrolled) {
    return;
  }

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Authenticate",
  });

  if (result.success) {
    console.log("Success!");
  }
  return result.success;
};
