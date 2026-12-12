"use client";

import { useQuery } from "@tanstack/react-query";

import { useAccounts } from "@/features/accounts/hooks/useAccounts";
import { calculateBalancesAction } from "../lib/actions/calculateBalancesAction";
import { useMemo } from "react";
import { Account } from "@/features/accounts/types/account";

export function useTotalBalance(currency: string) {
  const { data: accounts = [], isLoading: isAccountsLoading } = useAccounts();

  const accountsSignature = useMemo(
    () =>
      accounts
        .map(
          (account: Account) =>
            `${account.id}:${account.current_balance}:${account.currency}:${account.is_hidden}`,
        )
        .join("|"),
    [accounts],
  );

  const query = useQuery({
    queryKey: ["totalBalance", currency, accountsSignature],
    queryFn: () => calculateBalancesAction(accounts, currency),
    enabled: !isAccountsLoading && accounts.length > 0,
  });

  return {
    active: query.data?.active ?? 0,
    hidden: query.data?.hidden ?? 0,
    isLoading: isAccountsLoading || query.isLoading,
    isFetching: query.isFetching,
    error: query.error,
  };
}
