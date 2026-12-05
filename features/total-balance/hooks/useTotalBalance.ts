"use client";

import { useQuery } from "@tanstack/react-query";

import { useAccounts } from "@/features/accounts/hooks/useAccounts";
import { calculateBalancesAction } from "../lib/actions/calculateBalancesAction";

export function useTotalBalance(currency: string) {
  const { data: accounts = [], isLoading: isAccountsLoading } = useAccounts();

  const query = useQuery({
    queryKey: ["totalBalance", currency, accounts],
    queryFn: () => calculateBalancesAction(accounts, currency),
    enabled: accounts.length > 0,
  });

  return {
    active: query.data?.active ?? 0,
    hidden: query.data?.hidden ?? 0,
    isLoading: isAccountsLoading || query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
  };
}
