
import AsyncStorage from "@react-native-async-storage/async-storage";

const AUTH_STORAGE_KEY = "auth-storage-key";


export async function saveAuthState(isLoggedIn: boolean) {
  try {
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(isLoggedIn));
  } catch (error) {
    console.error("Failed to save auth state:", error);
  }
}

export async function getAuthState(): Promise<boolean> {
  try {
    const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : false;
  } catch (error) {
    console.error("Failed to get auth state:", error);
    return false;
  }
}

