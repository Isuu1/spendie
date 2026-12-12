export type ExchangeRate = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};

export async function getFrankfurterRate(
  baseCurrency: string,
  quoteCurrency: string,
  date: string,
): Promise<ExchangeRate> {
  const url = new URL(
    `https://api.frankfurter.dev/v2/rate/${baseCurrency}/${quoteCurrency}`,
  );

  url.searchParams.set("date", date);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch exchange rate: ${baseCurrency}/${quoteCurrency} on ${date}`,
    );
  }

  return response.json();
}
