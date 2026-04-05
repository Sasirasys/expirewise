"use client";

import { useState, useEffect } from "react";
import { addDoc, collection, updateDoc, doc } from "firebase/firestore";
import { db } from "@/utils/firebase.browser";
import { useAuth } from "@/components/AuthProvider";

interface Ingredient {
  id: string;
  name: string;
  amount: "low" | "medium" | "high";
  expiry_date: Date;
  created_at: Date;
}

interface IngredientFormProps {
  isOpen: boolean;
  onClose: () => void;
  ingredient?: Ingredient | null;
}

export default function IngredientForm({
  isOpen,
  onClose,
  ingredient = null,
}: IngredientFormProps) {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [amount, setAmount] = useState<"low" | "medium" | "high">("low");
  const [expiryDate, setExpiryDate] = useState("");
  const [loading, setLoading] = useState(false);

  const isEditing = !!ingredient;

  useEffect(() => {
    if (isEditing && ingredient) {
      setName(ingredient.name);
      setAmount(ingredient.amount);
      setExpiryDate(ingredient.expiry_date.toISOString().split("T")[0]);
    } else {
      setName("");
      setAmount("low");
      setExpiryDate("");
    }
  }, [isEditing, ingredient]);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in first");
      return;
    }

    setLoading(true);
    try {
      const userId = user.uid;
      if (isEditing && ingredient) {
        const ingredientRef = doc(
          db,
          "users",
          userId,
          "ingredients",
          ingredient.id,
        );
        await updateDoc(ingredientRef, {
          name,
          amount,
          expiry_date: new Date(expiryDate),
        });
      } else {
        const ingredientsRef = collection(db, "users", userId, "ingredients");
        await addDoc(ingredientsRef, {
          name,
          amount,
          expiry_date: new Date(expiryDate),
          created_at: new Date(),
        });
      }
      // Reset form
      setName("");
      setAmount("low");
      setExpiryDate("");
      onClose();
    } catch (error) {
      console.error("Error saving ingredient:", error);
      alert(`Failed to ${isEditing ? "update" : "add"} ingredient`);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-3xl shadow-lg max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4 text-primary">
          {isEditing ? "Edit Ingredient" : "Add Ingredient"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-zinc-500 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="amount" className="block text-sm font-medium mb-1">
              Amount
            </label>
            <select
              id="amount"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value as "low" | "medium" | "high")
              }
              className="w-full p-2 border border-zinc-500 rounded"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="mb-4">
            <label
              htmlFor="expiryDate"
              className="block text-sm font-medium mb-1"
            >
              Expiry Date
            </label>
            <input
              id="expiryDate"
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full p-2 border border-zinc-500 rounded"
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-primary border border-primary rounded-3xl hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-3xl hover:bg-lime-700 disabled:opacity-50"
            >
              {loading
                ? isEditing
                  ? "Updating..."
                  : "Adding..."
                : isEditing
                  ? "Update Ingredient"
                  : "Add Ingredient"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
