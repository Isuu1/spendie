import { cn } from "@/shared/lib/cn";

type DashboardPanelLoaderProps = {
  height?: string | number;
};

const DashboardPanelLoader = ({ height }: DashboardPanelLoaderProps) => {
  const isHeightProvided = height !== undefined && height !== null;
  return (
    <div
      className={cn(
        isHeightProvided ? `h-[${height}px]` : "h-full",
        "flex items-center justify-center grow",
        "animate-shimmer w-full rounded-2xl",
        "bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.1)_37%,rgba(255,255,255,0.05)_63%)] bg-size-[1000px_100%]",
      )}
    ></div>
  );
};

export default DashboardPanelLoader;
