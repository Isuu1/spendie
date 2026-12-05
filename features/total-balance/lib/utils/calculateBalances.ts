import dayjs from "dayjs";
import type { Account } from "@/features/accounts/types/account";
import { getExchangeRate } from "@/shared/lib/currency/getExchangeRate";

type BalanceTotals = {
  active: number;
  hidden: number;
};

export type BalanceSummary = {
  active: number;
  hidden: number;
};

export async function calculateBalances(
  accounts: Account[],
  targetCurrency: string,
): Promise<BalanceSummary> {
  const balancesByCurrency = new Map<string, BalanceTotals>();

  // Group balances by currency and visibility
  for (const account of accounts) {
    const currency = account.currency.toUpperCase();
    const balance = account.current_balance ?? 0;

    if (!balancesByCurrency.has(currency)) {
      balancesByCurrency.set(currency, {
        active: 0,
        hidden: 0,
      });
    }

    const totals = balancesByCurrency.get(currency)!;

    if (account.is_hidden) {
      totals.hidden += balance;
    } else {
      totals.active += balance;
    }
  }

  const date = dayjs().format("YYYY-MM-DD");

  // Convert each currency group
  const convertedBalances = await Promise.all(
    Array.from(balancesByCurrency.entries()).map(
      async ([sourceCurrency, totals]) => {
        const rate =
          sourceCurrency === targetCurrency
            ? 1
            : await getExchangeRate(sourceCurrency, targetCurrency, date);

        return {
          active: totals.active * rate,
          hidden: totals.hidden * rate,
        };
      },
    ),
  );

  return convertedBalances.reduce(
    (result, balance) => ({
      active: result.active + balance.active,
      hidden: result.hidden + balance.hidden,
    }),
    { active: 0, hidden: 0 },
  );
}
