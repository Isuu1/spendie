import React from "react";
import dayjs from "dayjs";
//Types
import { RecurringPayment } from "../types/recurringPayment";
//Components
import PaymentStatus from "./PaymentStatus";
import PaymentCategory from "./PaymentCategory";
import { Amount } from "@/shared/components/Amount";
//Icons
import { Repeat } from "lucide-react";
//Hooks
import { useUserSettings } from "@/features/user/hooks/useUserSettings";

type PaymentCardProps = {
  payment: RecurringPayment;
};

const PaymentCard = ({ payment }: PaymentCardProps) => {
  const { data: settings } = useUserSettings();

  const isPaymentTracked =
    payment.account_id !== null && payment.account_id !== undefined;

  return (
    <div className="flex flex-col gap-5 relative">
      <div className="flex gap-2 w-full">
        {isPaymentTracked && payment.is_paused === false ? (
          <span className="text-xs text-green-500 font-semibold py-1 px-2 rounded-lg bg-green-800">
            Tracked
          </span>
        ) : (
          <span className="text-xs text-red-300 font-semibold py-1 px-2 rounded-lg bg-red-800">
            Untracked
          </span>
        )}
        {payment.is_paused ? (
          <span className="text-xs text-red-300 font-semibold py-1 px-2 rounded-lg bg-red-800">
            Paused
          </span>
        ) : (
          <span className="text-xs text-green-500 font-semibold py-1 px-2 rounded-lg bg-green-800">
            Active
          </span>
        )}
      </div>

      <h3>{payment.name}</h3>

      <div className="flex justify-between mt-2">
        <span
          className={`font-semibold px-3 py-1 rounded-md ${payment.type === "Expense" ? "bg-red-800" : "bg-green-700"}`}
        >
          {payment.type === "Expense" ? "-" : "+"}{" "}
          <Amount amount={payment.amount} currency={settings?.currency ?? ""} />
        </span>
        <span className="flex items-center gap-2">
          <Repeat size={16} />
          {payment.repeat}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span>Next</span>
        <span className="whitespace-nowrap">
          {dayjs(payment.next_payment_date).format("D MMMM YYYY")}
        </span>
      </div>

      <PaymentStatus payment={payment} className="ml-auto" />
      <PaymentCategory category={payment.category} />
    </div>
  );
};

export default PaymentCard;
