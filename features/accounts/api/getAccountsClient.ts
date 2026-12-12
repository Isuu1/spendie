import { Account } from "../types/account";

export async function getAccountsClient(): Promise<Account[]> {
  const res = await fetch("/api/plaid/accounts");

  if (!res.ok) {
    throw new Error("Failed to fetch accounts");
  }

  return res.json();
}
