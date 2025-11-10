import { create } from "zustand";

export interface Transaction {
  id: number;
  date: string; // YYYY-MM-DD
  amount: number;
  category: string;
  type: "income" | "expense"; // Добавлено поле типа транзакции
}

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void; // id будет присваиваться автоматически
  removeTransaction: (id: number) => void;
  getMonthlySummary: (month: string) => { income: number; expenses: number; transactions: Transaction[] };
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  
  addTransaction: (t) => {
    const newTransaction: Transaction = {
      ...t,
      id: get().transactions.length + 1, // авто id
    };
    set((state) => ({ transactions: [...state.transactions, newTransaction] }));
  },

  removeTransaction: (id) => {
    set((state) => ({ transactions: state.transactions.filter((t) => t.id !== id) }));
  },

  getMonthlySummary: (month) => {
    const monthTransactions = get().transactions.filter((t) => {
      const tMonth = new Date(t.date).toLocaleString("default", { month: "short", year: "numeric" });
      return tMonth === month;
    });

    const income = monthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expenses, transactions: monthTransactions };
  },
}));
