"use client";
import { createContext, useEffect, useState, useMemo, ReactNode } from "react";
import type { User } from "../types/user";

type Credentials = { email: string; password: string };
type AuthContextType = {
  currentUser: User | null;
  login: (payload: Credentials) => Promise<User>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        return JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        return null;
      }
    }
    return null;
  });

  const login = async (payload: Credentials) => {
    const res = await fetch("http://localhost:8800/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      let message = "Login failed"; // fallback
      try {
        const errorData = await res.json();
        if (errorData?.message) {
          message = errorData.message; // 👈 use backend message
        }
      } catch {
        // ignore JSON parse errors, stick with fallback
      }
      throw new Error(message);
    }

    const user: User = await res.json();
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
    }
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("user");
    }
  }, [currentUser]);

  const value: AuthContextType = useMemo(
    () => ({ currentUser, login, logout }),
    [currentUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
