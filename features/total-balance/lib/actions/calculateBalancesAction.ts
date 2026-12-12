"use server";

import { calculateBalances } from "../utils/calculateBalances";
import type { Account } from "@/features/accounts/types/account";

export async function calculateBalancesAction(
  accounts: Account[],
  targetCurrency: string,
) {
  return calculateBalances(accounts, targetCurrency);
}
