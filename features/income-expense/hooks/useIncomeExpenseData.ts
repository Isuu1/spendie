import { useMemo } from "react";
import dayjs from "dayjs";
import { useQuery } from "@tanstack/react-query";

import { useTransactions } from "../../transactions/hooks/useTransactions";
import { Transaction } from "../../transactions/types/transaction";
import { PeriodOptions } from "../types/periodOptions";
import { displayMonthsRange } from "../lib/utils/displayMonthsRange";
import { aggregateTransactionsAction } from "../lib/utils/aggregateTransactionsAction";

type TransactionType = "income" | "expense";

type UseIncomeExpenseDataProps = {
  type: TransactionType;
  selectedPeriod: PeriodOptions;
  currency: string;
};

export function useIncomeExpenseData({
  type,
  selectedPeriod,
  currency,
}: UseIncomeExpenseDataProps) {
  const { data: transactions = [], isLoading: isTransactionsLoading } =
    useTransactions();

  const periodMap = {
    last3Months: 3,
    last6Months: 6,
  } as const;

  const monthsToShow = periodMap[selectedPeriod];

  const displayedMonths = displayMonthsRange(monthsToShow);

  const filteredTransactions = useMemo(() => {
    const startDate = dayjs()
      .subtract(monthsToShow - 1, "month")
      .startOf("month");

    const endDate = dayjs().endOf("month");

    return transactions.filter((transaction: Transaction) => {
      const transactionDate = dayjs(transaction.date);

      const isInPeriod =
        !transactionDate.isBefore(startDate) &&
        !transactionDate.isAfter(endDate);

      if (!isInPeriod) {
        return false;
      }

      const isIncome = transaction.amount < 0;

      if (type === "income") {
        return isIncome;
      }

      return !isIncome;
    });
  }, [transactions, type, monthsToShow]);

  const transactionSignature = useMemo(() => {
    return filteredTransactions
      .map(
        (transaction: Transaction) =>
          `${transaction.id}:${transaction.amount}:${dayjs(
            transaction.date,
          ).format("YYYY-MM-DD")}:${transaction.iso_currency_code}`,
      )
      .join("|");
  }, [filteredTransactions]);

  const {
    data: aggregatedTransactions = [],
    isLoading: isAggregationLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: [
      "income-expense",
      type,
      currency,
      selectedPeriod,
      transactionSignature,
    ],
    queryFn: () => aggregateTransactionsAction(filteredTransactions, currency),
    enabled: filteredTransactions.length > 0,
  });

  const chartData = useMemo(() => {
    const amountByMonth = new Map(
      aggregatedTransactions.map((transaction) => [
        transaction.month,
        transaction.amount,
      ]),
    );

    return Array.from({ length: monthsToShow }, (_, index) => {
      const month = dayjs().subtract(monthsToShow - 1 - index, "month");

      const monthKey = month.format("YYYY-MM");

      return {
        month: month.format("MMM"),
        amount: amountByMonth.get(monthKey) ?? 0,
      };
    });
  }, [aggregatedTransactions, monthsToShow]);

  return {
    chartData,
    displayedMonths,
    hasTransactions: filteredTransactions.length > 0,
    isLoading: isTransactionsLoading || isAggregationLoading,
    isFetching,
    error,
  };
}
