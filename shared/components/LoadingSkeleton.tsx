import React from "react";
import { cn } from "../lib/cn";

const LoadingSkeleton = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "animate-shimmer w-full rounded-2xl",
        "bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.1)_37%,rgba(255,255,255,0.05)_63%)] bg-size-[1000px_100%]",
        className,
      )}
    ></div>
  );
};

export default LoadingSkeleton;
