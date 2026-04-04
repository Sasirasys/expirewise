"use client";

import { useState, useEffect } from "react";
import { getDocs, collection, query, orderBy } from "firebase/firestore";
import { db } from "@/utils/firebase.browser";
import { useAuth } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";
import IngredientForm from "@/components/IngredientForm";

interface Ingredient {
  id: string;
  name: string;
  amount: "low" | "medium" | "high";
  expiry_date: Date;
  created_at: Date;
}

export default function Input() {
  const { user } = useAuth();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(
    null,
  );

  useEffect(() => {
    if (user) {
      fetchIngredients();
    } else {
      setIngredients([]);
      setLoading(false);
    }
  }, [user]);

  const fetchIngredients = async () => {
    if (!user) return;
    try {
      const ingredientsRef = collection(db, "users", user.uid, "ingredients");
      const q = query(ingredientsRef, orderBy("created_at", "desc"));
      const querySnapshot = await getDocs(q);
      const ingredientsData: Ingredient[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();

        ingredientsData.push({
          id: doc.id,
          name: data.name,
          amount: data.amount,
          expiry_date: data.expiry_date.toDate(),
          created_at: data.created_at.toDate(),
        });
      });
      setIngredients(ingredientsData);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingIngredient(null);
    // Refresh ingredients after adding/editing
    if (user) {
      fetchIngredients();
    }
  };

  const handleEdit = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <h2 className="text-2xl font-semibold text-black mb-4">
          Input Ingredients
        </h2>
        <p className="text-zinc-600 mb-6">
          Add new ingredients with their expiration dates.
        </p>
        <button
          onClick={() => {
            setEditingIngredient(null);
            setIsFormOpen(true);
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mb-8"
        >
          Add Ingredient
        </button>

        <h3 className="text-xl font-semibold text-black mb-4">
          Your Ingredients
        </h3>
        {loading ? (
          <p>Loading ingredients...</p>
        ) : ingredients.length === 0 ? (
          <p className="text-zinc-600">No ingredients added yet.</p>
        ) : (
          <div className="space-y-4">
            {ingredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="border rounded-lg p-4 bg-white shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-lg">{ingredient.name}</h4>
                    <p className="text-sm text-zinc-600">
                      Amount:{" "}
                      <span className="capitalize">{ingredient.amount}</span>
                    </p>
                    <p className="text-sm text-zinc-600">
                      Expires: {ingredient.expiry_date.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => handleEdit(ingredient)}
                      className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                      Edit
                    </button>
                    <p className="text-xs text-zinc-500">
                      Added: {ingredient.created_at.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <IngredientForm
          isOpen={isFormOpen}
          onClose={handleFormClose}
          ingredient={editingIngredient}
        />
      </main>
    </div>
  );
}
