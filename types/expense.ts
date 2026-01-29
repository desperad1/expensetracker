import { Timestamp } from "firebase/firestore";

export interface Expense {
  id?: string;
  amount: number;
  date: Date | Timestamp;
  category: string;
  description: string;
  userId: string;
  createdAt?: Date | Timestamp;
}

export interface ExpenseFormData {
  amount: number;
  date: string;
  category: string;
  description: string;
}

export const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Entertainment",
  "Shopping",
  "Bills",
  "Healthcare",
  "Education",
  "Other",
] as const;

export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
