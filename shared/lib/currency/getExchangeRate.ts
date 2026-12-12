import { createClient } from "@/supabase/server";
import { getFrankfurterRate } from "./providers/frankfurter";

export async function getExchangeRate(
  baseCurrency: string,
  quoteCurrency: string,
  date: string,
): Promise<number> {
  const supabase = await createClient();

  console.log("Looking for exchange rate:", {
    date,
    baseCurrency,
    quoteCurrency,
  });

  const { data, error } = await supabase
    .from("exchange_rates")
    .select("*")
    .eq("requested_date", date)
    .eq("base_currency", baseCurrency)
    .eq("quote_currency", quoteCurrency)
    .maybeSingle();

  console.log("Exchange rate query result:", { data, error });

  if (error) {
    throw new Error(
      `Failed to fetch exchange rate from database: ${error.message}`,
    );
  }

  // Rate already cached
  if (data) {
    console.log("Exchange rate found in cache:", data);
    return Number(data.rate);
  }

  // Rate not cached - fetch it from Frankfurter
  const exchangeRate = await getFrankfurterRate(
    baseCurrency,
    quoteCurrency,
    date,
  );
  console.log("Inserting exchange rate:", {
    requested_date: date,
    rate_date: exchangeRate.date,
    base_currency: exchangeRate.base,
    quote_currency: exchangeRate.quote,
    rate: exchangeRate.rate,
  });

  // Store the rate against the date we originally requested
  const { error: insertError } = await supabase.from("exchange_rates").upsert(
    {
      requested_date: date,
      rate_date: exchangeRate.date,
      base_currency: exchangeRate.base,
      quote_currency: exchangeRate.quote,
      rate: exchangeRate.rate,
    },
    {
      onConflict: "requested_date,base_currency,quote_currency",
      ignoreDuplicates: true,
    },
  );

  if (insertError) {
    throw new Error(`Failed to store exchange rate: ${insertError.message}`);
  }

  return exchangeRate.rate;
}
