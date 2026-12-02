import { useMemo } from "react";
import dayjs from "dayjs";

import { useTransactions } from "../../transactions/hooks/useTransactions";
import { Transaction } from "../../transactions/types/transaction";
import { PeriodOptions } from "../types/periodOptions";
import { displayMonthsRange } from "../lib/utils/displayMonthsRange";

type TransactionType = "income" | "expense";

type UseIncomeExpenseDataProps = {
  type: TransactionType;
  selectedPeriod: PeriodOptions;
};

export function useIncomeExpenseData({
  type,
  selectedPeriod,
}: UseIncomeExpenseDataProps) {
  const { data: transactions = [] } = useTransactions();

  const periodMap = {
    last3Months: 3,
    last6Months: 6,
  } as const;

  const monthsToShow = periodMap[selectedPeriod];

  const displayedMonths = displayMonthsRange(monthsToShow);

  const chartData = useMemo(() => {
    const amountByMonth = new Map<string, number>();

    transactions.forEach((transaction: Transaction) => {
      const isIncome = transaction.amount < 0;

      if (type === "income" && !isIncome) return;
      if (type === "expense" && isIncome) return;

      const monthKey = dayjs(transaction.date).format("YYYY-MM");

      amountByMonth.set(
        monthKey,
        (amountByMonth.get(monthKey) ?? 0) + Math.abs(transaction.amount),
      );
    });

    return Array.from({ length: monthsToShow }, (_, index) => {
      const month = dayjs().subtract(monthsToShow - 1 - index, "month");

      const monthKey = month.format("YYYY-MM");

      return {
        month: month.format("MMM"),
        amount: amountByMonth.get(monthKey) ?? 0,
      };
    });
  }, [transactions, monthsToShow, type]);

  return {
    chartData,
    displayedMonths,
    hasTransactions: transactions.length > 0,
  };
}
