import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import React from "react";
import { useChooseCurrency } from "../lib/useChooseCurrency";

export const currencyOptions = ["USD", "EUR", "GBP"] as const;

const CurrencySelector = () => {
  const { data: settings } = useUserSettings();
  const currency = settings?.currency ?? "GBP";

  const { mutate: chooseCurrency, isPending } = useChooseCurrency();

  return (
    <div>
      <h4 className="text-secondary">Currency Selector</h4>
      {currencyOptions.map((option) => (
        <p
          key={option}
          onClick={() => {
            if (option !== currency && !isPending) {
              chooseCurrency(option);
            }
          }}
        >
          {option}
        </p>
      ))}
    </div>
  );
};

export default CurrencySelector;
