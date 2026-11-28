import React, { useMemo, useState } from "react";
import dayjs from "dayjs";
//Hooks
import { useTransactions } from "../../transactions/hooks/useTransactions";
import { useUserSettings } from "../../user/hooks/useUserSettings";
//Components
import AmountChart from "@/features/income-expense/components/AmountChart";
import PeriodSelector from "./PeriodSelector";
//Types
import { Transaction } from "../../transactions/types/transaction";

type periodOptions = "last3Months" | "last6Months";

const IncomePanel = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<periodOptions>("last3Months");

  const { data: transactions = [] } = useTransactions();
  const { data: settings } = useUserSettings();

  const periodMap = {
    last3Months: 3,
    last6Months: 6,
  } as const;

  const monthsToShow = periodMap[selectedPeriod];

  //Display which months are displayed now
  const displayedMonths = useMemo(() => {
    const months: string[] = [];
    for (let i = 0; i < monthsToShow; i++) {
      const month = dayjs().subtract(monthsToShow - 1 - i, "month");
      //take first and last month and display them with a dash
      if (i === 0 || i === monthsToShow - 1) {
        months.push(month.format("MMMM"));
      }
      //add dash between first and last month
      if (i === 0 && monthsToShow > 1) {
        months.push(" - ");
      }
    }
    const currentYear = dayjs().year();
    return `${months.join("")} ${currentYear}`;
  }, [monthsToShow]);

  const chartData = useMemo(() => {
    const incomeByMonth = new Map<string, number>();

    transactions.forEach((transaction: Transaction) => {
      if (transaction.amount >= 0) return;
      const monthKey = dayjs(transaction.date).format("YYYY-MM");

      incomeByMonth.set(
        monthKey,
        (incomeByMonth.get(monthKey) ?? 0) + Math.abs(transaction.amount),
      );
    });

    return Array.from({ length: monthsToShow }, (_, index) => {
      const month = dayjs().subtract(monthsToShow - 1 - index, "month");
      const monthKey = month.format("YYYY-MM");

      return {
        month: month.format("MMM"),
        amount: incomeByMonth.get(monthKey) ?? 0,
      };
    });
  }, [transactions, monthsToShow]);

  return (
    <div className="flex flex-col gap-4 grow">
      <div className="flex items-center justify-between gap-4">
        <h4 className="text-secondary">Income</h4>
        <PeriodSelector
          selectedPeriod={selectedPeriod}
          onChange={setSelectedPeriod}
        />
      </div>
      <p>{displayedMonths}</p>
      <div className="grow flex flex-col justify-center">
        {transactions && transactions.length === 0 ? (
          <p className="text-sm text-muted-foreground self-center">
            No income data available for the selected period.
          </p>
        ) : (
          <AmountChart
            data={chartData}
            currency={settings?.currency || "USD"}
          />
        )}
      </div>
      {/* <div className="flex gap-2 leading-none font-medium">
        Summary of all income transactions
      </div> */}
    </div>
  );
};

export default IncomePanel;
