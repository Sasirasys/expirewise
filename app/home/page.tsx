"use client";

import { useAuth } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";
import { db } from "@/utils/firebase.browser";
import {
  collection,
  query,
  orderBy,
  getDocs,
  addDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { AIReply, IngredientForAI } from "@/app/interface";
import { expiryStatus } from "@/utils/expiryStatus";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const { user } = useAuth();
  const [ingredients, setIngredients] = useState<
    IngredientForAI[] | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [textInput, setTextInput] = useState("");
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
        const generated_expiry_status = expiryStatus(
          data.expiry_date.toDate(),
        ).label;

        // Don't send expired ingredients to agent
        if (generated_expiry_status !== "Expired") {
          ingredientsData.push({
            id: doc.id,
            name: data.name,
            amount: data.amount,
            expiry_date: data.expiry_date.toDate(),
            expiry_status: generated_expiry_status,
          });
        }
      });
      setIngredients(ingredientsData);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
    } finally {
      setLoading(false);
    }
  };

  const addRecipe = async (userId: string, recipeData: AIReply) => {
    try {
      // Reference the path users/{id}/recipe
      const recipeCollectionRef = collection(db, "users", userId, "recipes");

      const docRef = await addDoc(recipeCollectionRef, {
        reason: recipeData.reason,
        menuName: recipeData.menuName,
        recipeText: recipeData.recipeText,
        createdAt: new Date(),
      });

      console.log("Recipe added with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding recipe: ", e);
    }
  };

  const onGenerateMeal = async () => {
    if (!user) return;
    if (!ingredients) {
      setAiReply({
        reason: "Please input your ingredients first!",
        menuName: "",
        recipeText: `No ingredients`,
      });
      return;
    }
    setAiReply(undefined);
    setLoading(true);
    const response = await fetch("/api/call-agent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.uid,
        textInput: textInput,
        ingredients: ingredients,
      }), // Body must be a string or Buffer
    });

    if (!response.ok) {
      setAiReply({
        reason: "Error occured, please try again.",
        menuName: undefined,
        recipeText: undefined,
      });
    } else {
      const data = await response.json();
      addRecipe(user.uid, data);
      setAiReply(data);
    }
    setLoading(false);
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
      <main className="max-w-4xl mx-auto p-8 flex flex-col">
        <h2 className="text-2xl font-semibold text-primary mb-4">
          Welcome, {user?.displayName}!
        </h2>
        <p className="text-zinc-600">
          Thinking about what to make from remaining ingredients?
        </p>
        <div className="flex flex-col sm:flex-row my-4 gap-x-2 gap-y-4">
          <input
            id="textInput"
            title="Additional input"
            placeholder="Optional Input"
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            className="w-full p-2 border border-zinc-500 rounded"
          />
          <button
            onClick={onGenerateMeal}
            className="flex justify-center gap-2 pr-4 pl-3 py-2 min-w-45 bg-blue-900 text-white rounded-3xl hover:bg-blue-800"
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
        </div>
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
          <div>
            {aiReply.reason && (
              <div className="border border-blue-300 p-4 mb-4 rounded-3xl bg-blue-100 text-blue-950">
                {aiReply.reason}
              </div>
            )}
            {(aiReply.menuName || aiReply.recipeText) && (
              <div className="border border-zinc-400 p-6 rounded-3xl">
                {aiReply.menuName && (
                  <div className="flex justify-center text-center items-center gap-2">
                    <h1 className="text-2xl ">{aiReply.menuName}</h1>
                  </div>
                )}
                {aiReply.recipeText && (
                  <ReactMarkdown>{aiReply.recipeText}</ReactMarkdown>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
