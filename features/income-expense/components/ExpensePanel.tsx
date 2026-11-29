import React, { useMemo, useState } from "react";
import dayjs from "dayjs";
//Hooks
import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import { useUserSettings } from "@/features/user/hooks/useUserSettings";
//Components
import AmountChart from "@/features/income-expense/components/AmountChart";
import PeriodSelector from "./PeriodSelector";
//Types
import { Transaction } from "@/features/transactions/types/transaction";
import { PeriodOptions } from "../types/periodOptions";
//Utils
import { displayMonthsRange } from "../lib/utils/displayMonthsRange";

const ExpensePanel = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodOptions>("last3Months");

  const { data: transactions = [] } = useTransactions();
  const { data: settings } = useUserSettings();

  const periodMap = {
    last3Months: 3,
    last6Months: 6,
  } as const;

  const monthsToShow = periodMap[selectedPeriod];

  const displayedMonths = displayMonthsRange(monthsToShow);

  const chartData = useMemo(() => {
    const expenseByMonth = new Map<string, number>();

    transactions.forEach((transaction: Transaction) => {
      if (transaction.amount <= 0) return;

      const monthKey = dayjs(transaction.date).format("YYYY-MM");

      expenseByMonth.set(
        monthKey,
        (expenseByMonth.get(monthKey) ?? 0) + Math.abs(transaction.amount),
      );
    });

    return Array.from({ length: monthsToShow }, (_, index) => {
      const month = dayjs().subtract(monthsToShow - 1 - index, "month");
      const monthKey = month.format("YYYY-MM");

      return {
        month: month.format("MMM"),
        amount: expenseByMonth.get(monthKey) ?? 0,
      };
    });
  }, [transactions, monthsToShow]);

  return (
    <div className="flex flex-col gap-4 grow">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-secondary">Expense</h4>
        <PeriodSelector
          selectedPeriod={selectedPeriod}
          onChange={setSelectedPeriod}
        />
      </div>
      <p>{displayedMonths}</p>
      <div className="grow flex flex-col justify-center">
        {transactions && transactions.length === 0 ? (
          <p className="text-sm text-muted-foreground self-center">
            No expense data available for the selected period.
          </p>
        ) : (
          <AmountChart
            data={chartData}
            currency={settings?.currency ?? "USD"}
          />
        )}
      </div>
    </div>
  );
};

export default ExpensePanel;
