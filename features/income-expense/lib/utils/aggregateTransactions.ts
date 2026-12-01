import { convertAmount } from "@/shared/lib/currency/convertAmount";
import dayjs from "dayjs";
import type { Transaction } from "@/features/transactions/types/transaction";

type AggregatedTransaction = {
  month: string;
  amount: number;
};

export async function aggregateTransactions(
  transactions: Transaction[],
  targetCurrency: string,
): Promise<AggregatedTransaction[]> {
  const convertedTransactions = await Promise.all(
    transactions.map(async (transaction) => {
      const date = dayjs(transaction.date).format("YYYY-MM-DD");

      const amount = await convertAmount(
        transaction.amount,
        transaction.iso_currency_code,
        targetCurrency,
        date,
      );

      return {
        date: transaction.date,
        amount,
      };
    }),
  );

  const grouped = new Map<string, number>();

  for (const transaction of convertedTransactions) {
    const month = dayjs(transaction.date).format("YYYY-MM");

    grouped.set(month, (grouped.get(month) ?? 0) + transaction.amount);
  }

  return Array.from(grouped.entries()).map(([month, amount]) => ({
    month,
    amount,
  }));
}
