import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
  Timestamp,
  onSnapshot,
  QuerySnapshot,
  DocumentData,
} from "firebase/firestore";
import { db } from "./firebase";
import { Expense } from "@/types/expense";

const EXPENSES_COLLECTION = "expenses";

export const createExpense = async (expense: Omit<Expense, "id" | "createdAt">): Promise<string> => {
  try {
    const expenseData = {
      ...expense,
      date: Timestamp.fromDate(expense.date as Date),
      createdAt: Timestamp.now(),
    };
    const docRef = await addDoc(collection(db, EXPENSES_COLLECTION), expenseData);
    return docRef.id;
  } catch (error) {
    console.error("Error creating expense:", error);
    throw error;
  }
};

export const getExpenses = async (userId: string): Promise<Expense[]> => {
  try {
    const q = query(
      collection(db, EXPENSES_COLLECTION),
      where("userId", "==", userId),
      orderBy("date", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      date: doc.data().date.toDate(),
      createdAt: doc.data().createdAt?.toDate(),
    })) as Expense[];
  } catch (error) {
    console.error("Error fetching expenses:", error);
    throw error;
  }
};

export const updateExpense = async (
  expenseId: string,
  updates: Partial<Omit<Expense, "id" | "userId" | "createdAt">>
): Promise<void> => {
  try {
    const expenseRef = doc(db, EXPENSES_COLLECTION, expenseId);
    const updateData: any = { ...updates };
    if (updates.date) {
      updateData.date = Timestamp.fromDate(updates.date as Date);
    }
    await updateDoc(expenseRef, updateData);
  } catch (error) {
    console.error("Error updating expense:", error);
    throw error;
  }
};

export const deleteExpense = async (expenseId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, EXPENSES_COLLECTION, expenseId));
  } catch (error) {
    console.error("Error deleting expense:", error);
    throw error;
  }
};

export const subscribeToExpenses = (
  userId: string,
  callback: (expenses: Expense[]) => void
): (() => void) => {
  const q = query(
    collection(db, EXPENSES_COLLECTION),
    where("userId", "==", userId),
    orderBy("date", "desc")
  );

  return onSnapshot(
    q,
    (snapshot: QuerySnapshot<DocumentData>) => {
      const expenses = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
      })) as Expense[];
      callback(expenses);
    },
    (error) => {
      console.error("Error subscribing to expenses:", error);
    }
  );
};
