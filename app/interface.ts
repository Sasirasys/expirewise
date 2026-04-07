import type { User } from "firebase/auth";

export interface AuthContextType {
  user: User | null;
  loading: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  amount: "low" | "medium" | "high";
  expiry_date: Date;
  created_at: Date;
}
export interface IngredientForAI {
  id: string;
  name: string;
  amount: "low" | "medium" | "high";
  expiry_date: Date;
  expiry_status: string;
}

export interface AIReply {
  reason: string;
  menuName: string | undefined;
  recipeText: string | undefined;
}

export interface Recipe {
  id: string;
  menuName: string;
  reason: string;
  recipeText: string;
  createdAt: Date;
}
