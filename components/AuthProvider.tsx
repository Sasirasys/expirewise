"use client";

import { createContext, useContext, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  auth,
  onAuthStateChanged,
} from "@/utils/firebase.browser";
import type { User } from "firebase/auth";

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // Set auth cookie for middleware
        document.cookie = "auth_user=true; path=/; max-age=2592000"; // 30 days
        
        // If on login page, redirect to home
        if (pathname === "/") {
          router.push("/home");
        }
      } else {
        // Remove auth cookie when signed out
        document.cookie = "auth_user=; path=/; max-age=0";
        
        // If on protected route, redirect to login
        if (pathname !== "/") {
          router.push("/");
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  return (
    <AuthContext.Provider value={{ user: null, loading: false }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
