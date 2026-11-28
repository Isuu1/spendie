import Button from "@/shared/components/ui/Button";
import React from "react";

type PeriodSelectorProps = {
  selectedPeriod: "last3Months" | "last6Months";
  handleSelectChange: (value: string) => void;
};

const PeriodSelector = ({
  selectedPeriod,
  handleSelectChange,
}: PeriodSelectorProps) => {
  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="secondary"
        className={`bg-background ${
          selectedPeriod === "last6Months" ? "bg-accent" : ""
        }`}
        onClick={() => handleSelectChange("last6Months")}
      >
        Last 6 months
      </Button>
      <Button
        size="sm"
        variant="secondary"
        className={`bg-background ${
          selectedPeriod === "last3Months" ? "bg-accent" : ""
        }`}
        onClick={() => handleSelectChange("last3Months")}
      >
        Last 3 months
      </Button>
    </div>
  );
};

export default PeriodSelector;
