//Components
import FutureBalance from "../../future-balance/components/FutureBalance";
import DashboardPanelLoader from "@/features/dashboard/components/DashboardPanelLoader";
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

  const { active, hidden, isLoading } = useTotalBalance(currency);

  const { income, expenses } = useMonthlySummary(currency);

  if (isLoading) {
    return <DashboardPanelLoader height={218} />;
  }

  return (
    <div className="flex flex-col gap-4 grow">
      <div className="flex flex-row justify-between items-center gap-5">
        <h4 className="text-secondary">Total Balance</h4>
      </div>
      <div className="flex gap-2 justify-between items-center">
        <Amount amount={active ?? 0} className="text-2xl font-semibold" />
        <div className="flex gap-2">
          <p className="text-sm text-secondary">Hidden accounts:</p>
          <Amount amount={hidden ?? 0} className="text-sm text-secondary" />
        </div>
      </div>

      <div className="flex flex-row gap-6 justify-between items-center">
        <p className="text-secondary">This month</p>
        <div className="flex flex-row gap-3">
          <p className="flex items-center gap-1 text-green-600 font-semibold">
            <ChevronUp size={17} />
            <Amount amount={income} />
          </p>
          <div className="flex items-center gap-1 text-red-600 font-semibold">
            <ChevronDown size={17} />
            <Amount amount={expenses} />
          </div>
        </div>
      </div>

      <FutureBalanceProvider totalBalance={active ?? 0}>
        <FutureBalance />
      </FutureBalanceProvider>
    </div>
  );
};

export default TotalBalancePanel;
