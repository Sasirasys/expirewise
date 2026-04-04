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
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-bold text-black">Welcome to ExpireWise</h1>
        <p className="text-lg text-zinc-600 max-w-lg">
          Your smart solution for managing food expiration dates and reducing
          waste.
        </p>
      </div>

      {user ? (
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-zinc-700">
            Signed in as{" "}
            <span className="font-semibold text-black">
              {user.displayName ?? user.email}
            </span>
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={loading}
            className="rounded-full border border-black px-6 py-3 text-black transition hover:bg-black/5 disabled:opacity-50"
          >
            Sign out
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSignIn}
          disabled={loading}
          className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in with Google"}
        </button>
      )}

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <Link
        href="/home"
        className="rounded-full bg-zinc-950 px-7 py-3 text-white transition hover:bg-zinc-800"
      >
        Continue
      </Link>
    </div>
  );
}
