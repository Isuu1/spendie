"use server";

import { createClient } from "@/supabase/server";

export async function selectCurrency(currency: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("User not authenticated");
  }

  const userId = user.id;

  //Validate the currency input
  const validCurrencies = ["USD", "EUR", "GBP"];

  if (!validCurrencies.includes(currency)) {
    throw new Error(`Invalid currency: ${currency}`);
  }

  const { data, error: updateError } = await supabase
    .from("user_settings")
    .update({ currency })
    .eq("user_id", userId)
    .select("currency")
    .single();

  if (updateError) {
    console.error("Error updating currency:", updateError);
    throw new Error("Failed to update currency");
  }

  return data;
}
