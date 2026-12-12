import { getExchangeRate } from "./getExchangeRate";

export async function convertAmount(
  amount: number,
  baseCurrency: string,
  targetCurrency: string,
  date: string,
): Promise<number> {
  if (baseCurrency === targetCurrency) {
    return amount;
  }

  const rate = await getExchangeRate(baseCurrency, targetCurrency, date);

  return amount * rate;
}
