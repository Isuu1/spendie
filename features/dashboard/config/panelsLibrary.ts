import React from "react";
//Components
import TotalBalancePanel from "@/features/total-balance/components/TotalBalancePanel";
import AccountsPanel from "@/features/accounts/components/AccountsPanel";
import TransactionsPanel from "@/features/transactions/components/TransactionsPanel";
import IncomePanel from "@/features/income-expense/components/IncomePanel";
import ExpensePanel from "@/features/income-expense/components/ExpensePanel";

export type PanelId =
  | "total-balance"
  | "accounts"
  | "transactions"
  | "income"
  | "expense";

export type PanelName =
  | "Total Balance"
  | "Accounts"
  | "Transactions"
  | "Income"
  | "Expense";

export type PanelDefinition = {
  id: PanelId;
  name: PanelName;
  component: React.ComponentType;
  className: string;
};

export const panelsLibrary: PanelDefinition[] = [
  {
    id: "total-balance",
    name: "Total Balance",
    component: TotalBalancePanel,
    className: "col-span-12 lg:col-span-5 xl:col-span-4 2xl:col-span-3",
  },
  {
    id: "income",
    name: "Income",
    component: IncomePanel,
    className: "col-span-12 lg:col-span-5 xl:col-span-4 2xl:col-span-3",
  },
  {
    id: "expense",
    name: "Expense",
    component: ExpensePanel,
    className: "col-span-12 lg:col-span-5 xl:col-span-4 2xl:col-span-3",
  },
  {
    id: "accounts",
    name: "Accounts",
    component: AccountsPanel,
    className: "col-span-12 lg:col-span-5 xl:col-span-4 2xl:col-span-3",
  },
  {
    id: "transactions",
    name: "Transactions",
    component: TransactionsPanel,
    className: "col-span-12 lg:col-span-6 xl:col-span-6 2xl:col-span-6",
  },
];
