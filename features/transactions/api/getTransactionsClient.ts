import { Transaction } from "../types/transaction";

export async function getTransactionsClient(): Promise<Transaction[]> {
  const res = await fetch("/api/plaid/transactions");

  if (!res.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return res.json();
}
