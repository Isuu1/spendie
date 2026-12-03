import React, { useState } from "react";
//Hooks
import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import { useIncomeExpenseData } from "../hooks/useIncomeExpenseData";
//Components
import AmountChart from "@/features/income-expense/components/AmountChart";
import PeriodSelector from "./PeriodSelector";
//Types
import { PeriodOptions } from "../types/periodOptions";

const ExpensePanel = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodOptions>("last3Months");

  const { data: settings } = useUserSettings();

  const { chartData, displayedMonths, hasTransactions } = useIncomeExpenseData({
    type: "expense",
    selectedPeriod,
    currency: settings?.currency ?? "USD",
  });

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
        {!hasTransactions ? (
          <p className="text-sm text-muted-foreground self-center">
            No expense data available for the selected period.
          </p>
        ) : (
          <AmountChart
            data={chartData}
            currency={settings?.currency ?? "GBP"}
          />
        )}
      </div>
    </div>
  );
};

export default ExpensePanel;
