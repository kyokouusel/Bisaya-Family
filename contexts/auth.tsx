import React, { createContext, useCallback, useContext, useState } from "react";

type User = { email: string };

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = useCallback(async (_email: string, _password: string) => {
    setIsLoading(true);
    try {
      setUser({ email: "bisaya slayer" });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signUp = useCallback(async (_email: string, _password: string) => {
    setIsLoading(true);
    try {
      setUser({ email: "bisaya slayer" });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
