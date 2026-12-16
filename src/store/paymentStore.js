
import { create } from "zustand";

const STORAGE_KEY = "dscribe_transactions";

const getSavedTransactions = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const usePaymentStore = create((set, get) => ({
  status: "Idle",
  transactions: getSavedTransactions(),
  currentTransaction: null,
  attemptCount: 0,

  setStatus: (status) => set({ status }),

  setCurrentTransaction: (transaction) =>
    set({ currentTransaction: transaction }),

  setAttemptCount: (attemptCount) => set({ attemptCount }),

  addOrUpdateTransaction: (transaction) => {
    const transactions = get().transactions;
    const existingIndex = transactions.findIndex(
      (item) => item.id === transaction.id
    );

    let updatedTransactions;

    if (existingIndex >= 0) {
      updatedTransactions = transactions.map((item) =>
        item.id === transaction.id ? transaction : item
      );
    } else {
      updatedTransactions = [transaction, ...transactions];
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTransactions));

    set({ transactions: updatedTransactions });
  },

  resetPayment: () =>
    set({
      status: "Idle",
      currentTransaction: null,
      attemptCount: 0,
    }),
}));
