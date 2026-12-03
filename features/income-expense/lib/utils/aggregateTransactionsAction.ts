"use server";
import type { Transaction } from "@/features/transactions/types/transaction";
import { aggregateTransactions } from "./aggregateTransactions";

export async function aggregateTransactionsAction(
  transactions: Transaction[],
  targetCurrency: string,
) {
  return aggregateTransactions(transactions, targetCurrency);
}
