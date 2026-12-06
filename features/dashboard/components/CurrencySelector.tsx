import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import React, { useState } from "react";
import { useChooseCurrency } from "../lib/useChooseCurrency";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import "@/node_modules/flag-icons/css/flag-icons.min.css";
import Button from "@/shared/components/ui/Button";

export const currencyOptions = ["USD", "EUR", "GBP"] as const;
type CurrencyOption = (typeof currencyOptions)[number];

const CURRENCY_FLAGS: Record<CurrencyOption, string> = {
  USD: "us",
  EUR: "eu",
  GBP: "gb",
};

const CurrencySelector = () => {
  const [open, setOpen] = useState(false);
  const { data: settings } = useUserSettings();
  const currency =
    currencyOptions.find((option) => option === settings?.currency) ?? "GBP";

  const { mutate: chooseCurrency, isPending } = useChooseCurrency();

  const handleSelect = (option: CurrencyOption) => {
    setOpen(false);
    chooseCurrency(option, {
      onError: () => {
        //Reopen if the mutation fails so the user can retry
        setOpen(true);
      },
    });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="secondary" size="default" disabled={isPending}>
          <span
            className={`cursor-pointer text-lg fi fi-${CURRENCY_FLAGS[currency]}`}
          />
          <p>{currency}</p>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-1 bg-card w-auto gap-2" align="end">
        {currencyOptions.map((option) => {
          const flagCode = CURRENCY_FLAGS[option];

          return (
            <Button
              key={option}
              type="button"
              variant="secondary"
              disabled={isPending}
              onClick={() => handleSelect(option)}
              aria-pressed={currency === option}
            >
              <span className={`text-lg fi fi-${flagCode}`} />
              <span className="text-white">{option}</span>
            </Button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
};

export default CurrencySelector;
