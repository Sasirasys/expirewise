"use client";

import { Recipe } from "@/app/interface";
import ReactMarkdown from "react-markdown";

export default function RecipePopup({
  isOpen,
  onClose,
  recipe,
}: {
  isOpen: boolean;
  onClose: () => void;
  recipe: Recipe | null;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex flex-col items-center justify-center z-50">
      <button
        title="close"
        onClick={onClose}
        className="text-white w-full h-2/10"
      />
      <div
        className="border border-zinc-400 mx-5 p-6 bg-white max-w-4xl rounded-3xl 
      overflow-y-scroll [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
      >
        {!recipe ? (
          <p>Recipe not found</p>
        ) : (
          <>
            {recipe.menuName && (
              <div className="flex justify-center text-center items-center gap-2">
                <h1 className="text-2xl ">{recipe.menuName}</h1>
              </div>
            )}
            {recipe.recipeText && (
              <ReactMarkdown>{recipe.recipeText}</ReactMarkdown>
            )}
            {recipe.reason && (
              <div className="border border-blue-300 p-4 mb-4 mt-4 rounded-3xl bg-blue-100 text-blue-950">
                {recipe.reason}
              </div>
            )}
          </>
        )}
      </div>
      <button onClick={onClose} className="text-white w-full h-2/10">
        Close
      </button>
    </div>
  );
}
