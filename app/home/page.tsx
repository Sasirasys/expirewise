"use client";

import { useAuth } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";
import { db } from "@/utils/firebase.browser";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { AIReply, IngredientForAI } from "@/app/interface";
import { expiryStatus } from "@/utils/expiryStatus";
import Link from "next/link";

export default function Home() {
  const { user } = useAuth();
  const [ingredients, setIngredients] = useState<
    IngredientForAI[] | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [aiReply, setAiReply] = useState<AIReply | undefined>();

  const fetchIngredients = async () => {
    if (!user) return;
    try {
      const ingredientsRef = collection(db, "users", user.uid, "ingredients");
      const q = query(ingredientsRef, orderBy("created_at", "desc"));
      const querySnapshot = await getDocs(q);
      const ingredientsData: IngredientForAI[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();

        ingredientsData.push({
          id: doc.id,
          name: data.name,
          amount: data.amount,
          expiry_date: data.expiry_date.toDate(),
          expiry_status: expiryStatus(data.expiry_date.toDate()).label,
        });
      });
      setIngredients(ingredientsData);
      console.log(ingredientsData);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && !ingredients) {
      fetchIngredients();
    } else {
      setIngredients(undefined);
    }
  }, [user]);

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
        {loading ? (
          <p>Loading...</p>
        ) : aiReply === undefined ? (
          <p className="text-zinc-600">
            See{" "}
            <Link
              href="/history"
              className="font-bold text-primary underline underline-offset-2"
            >
              Recipe History
            </Link>{" "}
            for recipes that you generated in the past.
          </p>
        ) : (
          <div className="space-y-4">
            <h3>{aiReply.menuName}</h3>
            <p>{aiReply.recipeText}</p>
          </div>
        )}
      </main>
    </div>
  );
}
