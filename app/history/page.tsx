"use client";

import { useState, useEffect } from "react";
import {
  getDocs,
  collection,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/utils/firebase.browser";
import { useAuth } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";
import DeleteConfirm from "@/components/DeleteConfirm";
import { Recipe } from "@/app/interface";
import RecipePopup from "@/components/RecipePopup";

const formatter = new Intl.DateTimeFormat("en-GB");

export default function History() {
  const { user } = useAuth();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[] | undefined>();
  const [loading, setLoading] = useState(true);
  const [recipeToDelete, setRecipeToDelete] = useState<Recipe | null>(null);
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | null>(null);

  const fetchIngredients = async () => {
    if (!user) return;
    try {
      const recipesRef = collection(db, "users", user.uid, "recipes");
      const q = query(recipesRef, orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const recipesData: Recipe[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();

        recipesData.push({
          id: doc.id,
          menuName: data.menuName,
          reason: data.reason,
          recipeText: data.recipeText,
          createdAt: data.createdAt.toDate(),
        });
      });
      setRecipes(recipesData);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePopupClose = () => {
    setIsPopupOpen(false);
    setViewingRecipe(null);
    // Refresh recipe after adding/editing
    // if (user) {
    //   fetchIngredients();
    // }
  };

  const handleEdit = (recipe: Recipe) => {
    setViewingRecipe(recipe);
    setIsPopupOpen(true);
  };

  const handleDeleteClick = (recipe: Recipe) => {
    setRecipeToDelete(recipe);
  };

  const handleDeleteConfirm = async () => {
    if (!user || !recipeToDelete) return;

    try {
      const recipeRef = doc(
        db,
        "users",
        user.uid,
        "recipes",
        recipeToDelete.id,
      );
      await deleteDoc(recipeRef);
      setRecipeToDelete(null);
      await fetchIngredients();
    } catch (error) {
      console.error("Error deleting ingredient:", error);
      alert("Could not delete ingredient. Please try again.");
    }
  };

  const handleCancelDelete = () => {
    setRecipeToDelete(null);
  };

  useEffect(() => {
    if (user && !recipes) {
      fetchIngredients();
    } else {
      setRecipes(undefined);
      setLoading(false);
    }
  }, [user]);

  return (
    <div className="min-h-screen">
      <NavBar />
      <main className="max-w-4xl mx-auto p-8">
        <div className="mb-4">
          <h2 className="text-2xl font-semibold text-primary">Recipes</h2>
        </div>
        {loading || !recipes ? (
          <p>Loading recipes...</p>
        ) : recipes.length === 0 ? (
          <p className="text-zinc-600">No recipe added yet.</p>
        ) : (
          <div className="space-y-4">
            {recipes.map((recipe_item) => (
              <div
                key={recipe_item.id}
                className="flex flex-col border border-zinc-400 rounded-3xl p-4 bg-white shadow"
              >
                <div className="flex justify-between items-start gap-4">
                  <button
                    onClick={() => handleEdit(recipe_item)}
                    className="flex flex-col w-full gap-2"
                  >
                    <div className="flex gap-1 items-center">
                      <h4 className="font-semibold text-lg text-left">
                        {recipe_item.menuName}
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-500 text-left">
                      Added: {formatter.format(recipe_item.createdAt)}{" "}
                      {recipe_item.createdAt.getHours()}:
                      {recipe_item.createdAt.getMinutes()}
                    </p>
                  </button>
                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => handleDeleteClick(recipe_item)}
                      className="px-1 py-1 text-sm text-rose-700 rounded-3xl hover:text-red-600"
                      title="delete"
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
                        className="lucide lucide-trash2-icon lucide-trash-2"
                      >
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        <path d="M3 6h18" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <RecipePopup
          isOpen={isPopupOpen}
          onClose={handlePopupClose}
          recipe={viewingRecipe}
        />
        <DeleteConfirm
          isOpen={!!recipeToDelete}
          itemName={recipeToDelete?.menuName ?? "this recipe"}
          onCancel={handleCancelDelete}
          onConfirm={handleDeleteConfirm}
        />
      </main>
    </div>
  );
}
