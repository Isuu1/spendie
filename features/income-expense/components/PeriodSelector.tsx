import Button from "@/shared/components/ui/Button";
import React from "react";
import { PeriodOptions } from "../types/periodOptions";

type PeriodSelectorProps = {
  selectedPeriod: PeriodOptions;
  onChange: (value: PeriodOptions) => void;
};

const PeriodSelector = ({ selectedPeriod, onChange }: PeriodSelectorProps) => {
  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="secondary"
        className={`bg-background ${
          selectedPeriod === "last6Months" ? "bg-accent" : ""
        }`}
        onClick={() => onChange("last6Months")}
      >
        Last 6 months
      </Button>
      <Button
        size="sm"
        variant="secondary"
        className={`bg-background ${
          selectedPeriod === "last3Months" ? "bg-accent" : ""
        }`}
        onClick={() => onChange("last3Months")}
      >
        Last 3 months
      </Button>
    </div>
  );
};

export default PeriodSelector;
