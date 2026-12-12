import { getAccountsServer } from "@/features/accounts/api/getAccountsServer";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const accounts = await getAccountsServer();

    return NextResponse.json(accounts);
  } catch (error) {
    console.error("GET /api/plaid/accounts:", error);

    return NextResponse.json(
      { error: "Failed to fetch accounts" },
      { status: 500 },
    );
  }
}
