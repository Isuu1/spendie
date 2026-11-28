import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import React, { useMemo, useState } from "react";
import AmountChart from "@/features/income-expense/components/AmountChart";
import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import dayjs from "dayjs";
import { Transaction } from "@/features/transactions/types/transaction";
import PeriodSelector from "./PeriodSelector";

type periodOptions = "last3Months" | "last6Months";

const ExpensePanel = () => {
  const { data: transactions = [] } = useTransactions();

  const [selectedPeriod, setSelectedPeriod] =
    useState<periodOptions>("last3Months");

  const handleSelectChange = (value: string) => {
    if (value === "last3Months" || value === "last6Months") {
      setSelectedPeriod(value);
    }
  };

  const { data: settings } = useUserSettings();

  const periodMap = {
    last3Months: 3,
    last6Months: 6,
  } as const;

  const monthsToShow = periodMap[selectedPeriod];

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
          handleSelectChange={handleSelectChange}
        />
        {/* <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            className={`bg-background ${
              selectedPeriod === "last6Months" ? "bg-accent" : ""
            }`}
            onClick={() => handleSelectChange("last6Months")}
          >
            Last 6 months
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className={`bg-background ${
              selectedPeriod === "last3Months" ? "bg-accent" : ""
            }`}
            onClick={() => handleSelectChange("last3Months")}
          >
            Last 3 months
          </Button>
        </div> */}
      </div>
      <div className="grow flex flex-col justify-center">
        {transactions && transactions.length === 0 ? (
          <p className="text-sm text-muted-foreground self-center">
            No expense data available for the selected period.
          </p>
        ) : (
          <AmountChart
            data={chartData}
            currency={settings?.currency || "USD"}
          />
        )}
      </div>
    </div>
  );
};

export default ExpensePanel;
