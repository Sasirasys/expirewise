"use client";

import { useAuth } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Welcome, {user?.displayName}!
        </h2>
        <p className="text-zinc-600">
          Thinking about what to make from remaining ingredients?
        </p>
        <button
          onClick={() => {}}
          className="flex gap-2 mt-4 pr-4 pl-3 py-2 bg-blue-900 text-white rounded-3xl hover:bg-lime-700 mb-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-wand-sparkles-icon lucide-wand-sparkles"
          >
            <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
            <path d="m14 7 3 3" />
            <path d="M5 6v4" />
            <path d="M19 14v4" />
            <path d="M10 2v2" />
            <path d="M7 8H3" />
            <path d="M21 16h-4" />
            <path d="M11 3H9" />
          </svg>{" "}
          Generate Meal
        </button>
      </main>
    </div>
  );
}
