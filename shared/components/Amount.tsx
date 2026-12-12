import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import { cn } from "../lib/cn";

type AmountProps = {
  amount: number;
  currency?: string;
  showTransactionColors?: boolean;
  className?: string;
  showSign?: boolean;
};

export function Amount({
  amount,
  currency,
  showTransactionColors,
  className,
  showSign,
}: AmountProps) {
  const { data: settings } = useUserSettings();

  const selectedCurrency = currency ?? settings?.currency ?? "GBP";

  const isIncome = amount < 0;

  const displayAmount = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: selectedCurrency.toUpperCase(),
    currencyDisplay: "narrowSymbol",
  }).format(Math.abs(amount));

  return (
    <span
      className={cn(
        showTransactionColors
          ? isIncome
            ? "text-green-600"
            : "text-red-500"
          : undefined,
        className,
      )}
    >
      {showSign && amount !== 0 ? (amount > 0 ? "+ " : "- ") : null}
      {displayAmount}
    </span>
  );
}
