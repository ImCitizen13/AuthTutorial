import { getAuthState, saveAuthState } from "@/utils/localStorage";
import { router, SplashScreen } from "expo-router";
import { createContext, useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

type AuthContextType = {
  isReady: boolean;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  isReady: false,
  isLoggedIn: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async () => {
    setIsLoggedIn(true);
    await saveAuthState(true);
    router.replace("/");
  };
  const logout = async () => {
    setIsLoggedIn(false);
    await saveAuthState(false);
    router.replace("/login");
  };

  useEffect(() => {
    const checkAuthState = async () => {
      try {
        await new Promise((resolve) => {
          setTimeout(() => {
            resolve(null);
          }, 1500);
        });
        const authState = await getAuthState();
        if (authState !== null) {
          setIsLoggedIn(authState);
        }
      } catch (error) {
        console.error("Failed to check auth state:", error);
      }
      setIsReady(true);
    };
    checkAuthState();
  }, []);

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);
  return (
    <AuthContext.Provider value={{ isReady, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
