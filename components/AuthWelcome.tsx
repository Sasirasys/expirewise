"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  auth,
  signInWithGoogle,
  signOutFirebase,
  onAuthStateChanged,
} from "@/utils/firebase.browser";
import type { User } from "firebase/auth";

export default function AuthWelcome() {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setError(null);
    });

    return () => unsubscribe();
  }, []);

  async function handleSignIn() {
    setLoading(true);
    setError(null);

    try {
      await signInWithGoogle();
      router.push("/home");
    } catch (authError) {
      setError("Unable to sign in with Google. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    setLoading(true);
    setError(null);

    try {
      await signOutFirebase();
    } catch (signOutError) {
      setError("Unable to sign out. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-3xl ">
      <div className="space-y-4 text-center flex flex-col items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="51"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-hourglass-icon lucide-hourglass text-primary"
        >
          <path d="M5 22h14" />
          <path d="M5 2h14" />
          <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
          <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
        </svg>
        <h1 className="text-4xl font-bold text-primary">
          Welcome to ExpireWise
        </h1>
        <p className="text-lg text-zinc-600 max-w-lg">
          Your smart solution for managing food expiration dates and reducing
          waste.
        </p>
      </div>

      {user ? (
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-zinc-700">
            Signed in as{" "}
            <span className="font-semibold text-primary">
              {user.displayName ?? user.email}
            </span>
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={loading}
            className="rounded-full border border-primary px-6 py-3 text-primary transition hover:bg-black/5 disabled:opacity-50"
          >
            Sign out
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSignIn}
          disabled={loading}
          className="rounded-full bg-primary px-6 py-3 text-white transition hover:bg-lime-700 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in with Google"}
        </button>
      )}

      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
