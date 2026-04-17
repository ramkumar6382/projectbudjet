import { useState, useEffect, useCallback } from "react";

export interface Income {
  id: string;
  amount: number;
  description: string;
  date: string;
}

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
}

const EXPENSE_CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Entertainment", "Health", "Education", "Other"] as const;
export { EXPENSE_CATEGORIES };

function getKey(email: string, type: string) {
  return `${email}_${type}`;
}

export function useTransactions(userEmail: string | undefined) {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    if (!userEmail) return;
    setIncomes(JSON.parse(localStorage.getItem(getKey(userEmail, "income")) || "[]"));
    setExpenses(JSON.parse(localStorage.getItem(getKey(userEmail, "expenses")) || "[]"));
  }, [userEmail]);

  const save = useCallback((email: string, type: string, data: any[]) => {
    localStorage.setItem(getKey(email, type), JSON.stringify(data));
  }, []);

  const addIncome = useCallback((amount: number, description: string) => {
    if (!userEmail) return;
    const item: Income = { id: crypto.randomUUID(), amount, description, date: new Date().toISOString() };
    setIncomes(prev => {
      const next = [item, ...prev];
      save(userEmail, "income", next);
      return next;
    });
  }, [userEmail, save]);

  const deleteIncome = useCallback((id: string) => {
    if (!userEmail) return;
    setIncomes(prev => {
      const next = prev.filter(i => i.id !== id);
      save(userEmail, "income", next);
      return next;
    });
  }, [userEmail, save]);

  const addExpense = useCallback((amount: number, description: string, category: string) => {
    if (!userEmail) return;
    const item: Expense = { id: crypto.randomUUID(), amount, description, category, date: new Date().toISOString() };
    setExpenses(prev => {
      const next = [item, ...prev];
      save(userEmail, "expenses", next);
      return next;
    });
  }, [userEmail, save]);

  const deleteExpense = useCallback((id: string) => {
    if (!userEmail) return;
    setExpenses(prev => {
      const next = prev.filter(e => e.id !== id);
      save(userEmail, "expenses", next);
      return next;
    });
  }, [userEmail, save]);

  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const balance = totalIncome - totalExpenses;

  return { incomes, expenses, addIncome, deleteIncome, addExpense, deleteExpense, totalIncome, totalExpenses, balance };
}
