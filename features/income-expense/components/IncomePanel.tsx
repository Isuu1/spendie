import React, { useState } from "react";
//Hooks
import { useUserSettings } from "../../user/hooks/useUserSettings";
import { useIncomeExpenseData } from "../hooks/useIncomeExpenseData";
//Components
import AmountChart from "@/features/income-expense/components/AmountChart";
import PeriodSelector from "./PeriodSelector";
//Types
import { PeriodOptions } from "../types/periodOptions";

const IncomePanel = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodOptions>("last3Months");

  const { data: settings } = useUserSettings();

  const { chartData, displayedMonths, hasTransactions } = useIncomeExpenseData({
    type: "income",
    selectedPeriod,
    currency: settings?.currency ?? "USD",
  });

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
        {!hasTransactions ? (
          <p className="text-sm text-muted-foreground self-center">
            No income data available for the selected period.
          </p>
        ) : (
          <AmountChart
            data={chartData}
            currency={settings?.currency ?? "GBP"}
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
