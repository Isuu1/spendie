"use server";

import { aggregateTransactions } from "@/features/income-expense/lib/utils/aggregateTransactions";
import type { Transaction } from "@/features/transactions/types/transaction";

export async function calculateMonthlySummaryAction(
  transactions: Transaction[],
  currency: string,
) {
  const incomeTransactions = transactions.filter(
    (transaction) => transaction.amount < 0,
  );

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.amount > 0,
  );

  const [incomeData, expenseData] = await Promise.all([
    aggregateTransactions(incomeTransactions, currency),
    aggregateTransactions(expenseTransactions, currency),
  ]);

  return {
    income: incomeData.reduce((total, item) => total + item.amount, 0),
    expenses: expenseData.reduce((total, item) => total + item.amount, 0),
  };
}
