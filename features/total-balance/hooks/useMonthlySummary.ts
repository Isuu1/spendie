"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import { calculateMonthlySummaryAction } from "../lib/actions/calculateMonthlySummaryAction";
import { Transaction } from "@/features/transactions/types/transaction";

export function useMonthlySummary(currency: string) {
  const { data: transactions = [], isLoading: isTransactionsLoading } =
    useTransactions();

  const currentMonthTransactions = useMemo(() => {
    const startDate = dayjs().startOf("month");
    const endDate = dayjs().endOf("month");

    return transactions.filter((transaction: Transaction) => {
      const date = dayjs(transaction.date);

      return !date.isBefore(startDate) && !date.isAfter(endDate);
    });
  }, [transactions]);

  const transactionSignature = useMemo(
    () =>
      currentMonthTransactions
        .map(
          (transaction: Transaction) =>
            `${transaction.id}:${transaction.amount}:${dayjs(
              transaction.date,
            ).format("YYYY-MM-DD")}:${transaction.iso_currency_code}`,
        )
        .join("|"),
    [currentMonthTransactions],
  );

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["monthly-summary", currency, transactionSignature],
    queryFn: () =>
      calculateMonthlySummaryAction(currentMonthTransactions, currency),
    enabled: !isTransactionsLoading && currentMonthTransactions.length > 0,
  });

  return {
    income: data?.income ?? 0,
    expenses: data?.expenses ?? 0,
    isLoading: isTransactionsLoading || isLoading,
    isFetching,
    error,
  };
}
