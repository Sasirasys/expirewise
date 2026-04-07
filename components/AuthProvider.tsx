"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { auth, db, onAuthStateChanged } from "@/utils/firebase.browser";
import type { User } from "firebase/auth";
import { AuthContextType } from "@/app/interface";
import { doc, setDoc } from "firebase/firestore";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function addUserEmail(userId: string, userEmail: string) {
      const userRef = doc(db, "users", userId);

      try {
        // setDoc with { merge: true } creates the doc if missing,
        // or updates only the specified fields if it exists.
        await setDoc(
          userRef,
          {
            email: userEmail,
          },
          { merge: true },
        );

        // console.log("Email added or document updated successfully");
      } catch (error) {
        console.error("Error updating user document:", error);
      }
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        addUserEmail(currentUser.uid, currentUser.email!);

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
    <AuthContext.Provider value={{ user, loading }}>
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
