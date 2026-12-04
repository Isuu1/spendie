"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { selectCurrency } from "./selectCurrency";
import { UserSettings } from "@/features/user/types/user";

export function useChooseCurrency() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: selectCurrency,

    onSuccess: (data) => {
      queryClient.setQueryData(["userSettings"], (oldData: UserSettings) => ({
        ...oldData,
        currency: data?.currency,
      }));

      // Invalidate currency-dependent calculations
      queryClient.invalidateQueries({
        queryKey: ["income-expense"],
      });
    },
    onError: (error) => {
      console.error("Error selecting currency:", error);
      throw new Error("Failed to select currency");
    },
  });
}
