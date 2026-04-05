"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import NavBar from "@/components/NavBar";
import {
  auth,
  signOutFirebase,
  onAuthStateChanged,
} from "@/utils/firebase.browser";
import type { User } from "firebase/auth";

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  async function handleSignOut() {
    try {
      setError(null);
      await signOutFirebase();
      router.push("/");
    } catch (signOutError) {
      setError("Unable to sign out. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <NavBar />
        <main className="max-w-4xl mx-auto p-8">
          <p className="text-zinc-600">Loading...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <div className="rounded-3xl border border-zinc-400 p-6 shadow">
          <h2 className="text-2xl font-semibold text-primary mb-6">Profile</h2>

          {user ? (
            <div className="space-y-6">
              {user.photoURL && (
                <div>
                  <label className="text-sm font-medium text-zinc-700">
                    Profile Picture
                  </label>
                  <div className="mt-3 relative w-24 h-24">
                    <Image
                      src={user.photoURL}
                      alt="Profile"
                      fill
                      className="rounded-full object-cover"
                      priority
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-zinc-700">
                  Display Name
                </label>
                <p className="text-lg text-black mt-1">
                  {user.displayName || "Not set"}
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-zinc-700">
                  Email
                </label>
                <p className="text-lg text-black mt-1">{user.email}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-zinc-700">
                  User ID
                </label>
                <p className="text-sm text-zinc-600 mt-1 break-all">
                  {user.uid}
                </p>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                onClick={handleSignOut}
                className="rounded-3xl bg-rose-700 px-6 py-2 text-white transition hover:bg-red-600"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <p className="text-zinc-600">No user data available.</p>
          )}
        </div>
      </main>
    </div>
  );
}
