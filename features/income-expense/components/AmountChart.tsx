import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";
//Utils
import { formatAmount } from "@/shared/lib/utils/formatAmount";
import { formatChartAmount } from "../lib/utils/formatChartAmount";

type AmountChartProps = {
  data: {
    month: string;
    amount: number;
  }[];
  currency: string;
};

const AmountChart = ({ data, currency }: AmountChartProps) => {
  const chartConfig = {
    amount: {
      label: "Amount",
      color: "#d34702",
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-full flex grow">
      <BarChart
        accessibilityLayer
        data={data}
        margin={{ top: 15, left: 4, right: 4 }}
      >
        <CartesianGrid
          vertical={false}
          strokeDasharray="3 3"
          strokeOpacity={0.4}
        />
        <Bar
          dataKey="amount"
          fill="#d34702"
          radius={10}
          className="hover:fill-accent-foreground"
        >
          <LabelList
            position="top"
            offset={12}
            className="fill-foreground"
            fontSize={12}
            content={(props) => {
              const { x, y, width, value } = props;
              const numericValue = Number(value ?? 0);
              const amount = formatChartAmount(numericValue, currency);

              return (
                <text
                  x={Number(x) + Number(width) / 2}
                  y={y}
                  dy={-10}
                  className="fill-primary text-xs"
                  textAnchor="middle"
                >
                  {amount}
                </text>
              );
            }}
          />
        </Bar>
        <ChartTooltip
          content={
            <ChartTooltipContent
              indicator="line"
              hideLabel
              className="bg-background border-0 gap-10"
              formatter={(value) => {
                // ensure value is a number (formatter may receive undefined)
                const numericValue = Number(value ?? 0);
                const amount = formatAmount(
                  numericValue,
                  currency || "USD",
                ).displayAmount;
                return (
                  <span className="flex items-center gap-2">
                    <span className="bg-accent rounded-full size-3" />
                    <span>{amount}</span>
                  </span>
                );
              }}
            />
          }
          cursor={false}
        />
        <XAxis
          stroke="white"
          dataKey="month"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
      </BarChart>
    </ChartContainer>
  );
};

export default AmountChart;
