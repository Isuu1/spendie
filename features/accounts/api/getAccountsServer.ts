import { createClient } from "@/supabase/server";
import { Account } from "../types/account";

export async function getAccountsServer(): Promise<Account[]> {
  try {
    const supabase = await createClient();

    const { data: authData } = await supabase.auth.getUser();

    if (!authData.user) {
      throw new Error("User not authenticated");
    }

    const { data, error } = await supabase
      .from("accounts")
      .select("*")
      .eq("user_id", authData.user.id);

    if (error) {
      console.error("Failed to fetch accounts:", error);
      throw new Error("Failed to fetch accounts");
    }

    return data ?? [];
  } catch (error) {
    throw new Error(
      `Error in getAccountsServer: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
