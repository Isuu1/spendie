import { convertAmount } from "@/shared/lib/currency/convertAmount";
import dayjs from "dayjs";
import type { Transaction } from "@/features/transactions/types/transaction";

type AggregatedTransaction = {
  month: string;
  amount: number;
};

type DailyCurrencyTotals = Map<string, Map<string, number>>;

export async function aggregateTransactions(
  transactions: Transaction[],
  targetCurrency: string,
): Promise<AggregatedTransaction[]> {
  const dailyCurrencyTotals: DailyCurrencyTotals = new Map();

  // Group transactions by date + source currency
  for (const transaction of transactions) {
    const date = dayjs(transaction.date).format("YYYY-MM-DD");
    const currency = transaction.iso_currency_code;

    if (!dailyCurrencyTotals.has(date)) {
      dailyCurrencyTotals.set(date, new Map());
    }

    const currencyTotals = dailyCurrencyTotals.get(date)!;

    currencyTotals.set(
      currency,
      (currencyTotals.get(currency) ?? 0) + Math.abs(transaction.amount),
    );
  }

  const monthlyTotals = new Map<string, number>();

  // Convert each date/currency total once
  for (const [date, currencyTotals] of dailyCurrencyTotals) {
    const month = date.slice(0, 7);

    for (const [sourceCurrency, amount] of currencyTotals) {
      const convertedAmount = await convertAmount(
        amount,
        sourceCurrency,
        targetCurrency,
        date,
      );

      monthlyTotals.set(
        month,
        (monthlyTotals.get(month) ?? 0) + convertedAmount,
      );
    }
  }

  return Array.from(monthlyTotals.entries()).map(([month, amount]) => ({
    month,
    amount,
  }));
}
