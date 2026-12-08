//Components
import FutureBalance from "../../future-balance/components/FutureBalance";
import LoadingSkeleton from "@/shared/components/LoadingSkeleton";
import { Amount } from "@/shared/components/Amount";
//Hooks
import { useTotalBalance } from "../hooks/useTotalBalance";
import { useUserSettings } from "@/features/user/hooks/useUserSettings";
import { useMonthlySummary } from "../hooks/useMonthlySummary";
//Icons
import { ChevronDown, ChevronUp } from "lucide-react";
//Context
import { FutureBalanceProvider } from "@/features/future-balance/context/FutureBalanceContext";

const TotalBalancePanel = () => {
  const { data: settings } = useUserSettings();

  const currency = settings?.currency ?? "GBP";

  const {
    active,
    hidden,
    isLoading: isTotalBalanceLoading,
  } = useTotalBalance(currency);

  const {
    income,
    expenses,
    isLoading: isMonthlySummaryLoading,
  } = useMonthlySummary(currency);

  return (
    <div className="flex flex-col gap-4 grow">
      <div className="flex flex-row justify-between items-center gap-5">
        <h4 className="text-secondary">Total Balance</h4>
      </div>

      <div className="flex gap-2 justify-between items-center">
        {isTotalBalanceLoading ? (
          <LoadingSkeleton className="h-8 w-32 rounded-full" />
        ) : (
          <Amount amount={active ?? 0} className="text-2xl font-semibold" />
        )}
        <div className="flex gap-2 items-center">
          <p className="text-sm text-secondary">Hidden accounts:</p>
          {isTotalBalanceLoading ? (
            <LoadingSkeleton className="h-5 w-15 rounded-full" />
          ) : (
            <Amount amount={hidden ?? 0} className="text-sm text-secondary" />
          )}
        </div>
      </div>

      <div className="flex flex-row gap-6 justify-between items-center">
        <p className="text-secondary">This month</p>

        <div className="flex flex-row gap-3">
          {isMonthlySummaryLoading ? (
            <LoadingSkeleton className="h-4.25 w-35 rounded-full" />
          ) : (
            <>
              <p className="flex items-center gap-1 text-green-600 font-semibold">
                <ChevronUp size={17} />
                <Amount amount={income} />
              </p>
              <div className="flex items-center gap-1 text-red-600 font-semibold">
                <ChevronDown size={17} />
                <Amount amount={expenses} />
              </div>
            </>
          )}
        </div>
      </div>

      <FutureBalanceProvider
        totalBalance={active ?? 0}
        isTotalBalanceLoading={isTotalBalanceLoading}
      >
        <FutureBalance />
      </FutureBalanceProvider>
    </div>
  );
};

export default TotalBalancePanel;
