"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/components/auth/AuthContext";
import { getExpenses } from "@/lib/expenses";
import { Expense } from "@/types/expense";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";

export default function EditExpensePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpense = async () => {
      if (!user || !params.id) return;

      try {
        const expenses = await getExpenses(user.uid);
        const foundExpense = expenses.find((exp) => exp.id === params.id);
        if (foundExpense) {
          setExpense(foundExpense);
        } else {
          router.push("/expenses");
        }
      } catch (error) {
        console.error("Error fetching expense:", error);
        router.push("/expenses");
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [user, params.id, router]);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading expense...</p>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!expense) {
    return null;
  }

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Expense</h1>
        <ExpenseForm expense={expense} />
      </div>
    </ProtectedRoute>
  );
}
