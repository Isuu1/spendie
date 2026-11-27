//import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

//Components
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "@/components/ui/chart";
//Utils
//import { formatAmount } from "@/shared/lib/utils/formatAmount";
//Hooks

//Types
import { Transaction } from "@/features/transactions/types/transaction";

// const chartConfig = {
//   amount: {
//     label: "Amount",
//     color: "#d34702",
//   },
// } satisfies ChartConfig;

type ExpenseChartProps = {
  transactions: Transaction[];
  selectedPeriod: "last3Months" | "last6Months";
};

const ExpenseChart = ({}: ExpenseChartProps) => {
  return (
    <div>Test</div>
    // <ChartContainer config={chartConfig} className="mt-4 h-62.5">
    //   <BarChart
    //     accessibilityLayer
    //     data={chartData}
    //     //barSize={60}
    //     margin={{ top: 12, left: 4, right: 4 }}
    //   >
    //     <Bar
    //       dataKey="expense"
    //       fill="#d34702"
    //       radius={10}
    //       className="hover:fill-accent-foreground"
    //     >
    //       <LabelList
    //         position="top"
    //         offset={12}
    //         className="fill-foreground"
    //         fontSize={12}
    //         content={(props) => {
    //           const { x, y, value } = props;
    //           const numericValue = Number(value ?? 0);
    //           const amount = formatChartAmount(
    //             numericValue,
    //             settings?.currency || "USD",
    //           );

    //           return (
    //             <text x={x} y={y} dy={-10} className="fill-primary text-xs">
    //               {amount}
    //             </text>
    //           );
    //         }}
    //       />
    //     </Bar>
    //     <ChartTooltip
    //       content={
    //         <ChartTooltipContent
    //           indicator="line"
    //           hideLabel
    //           className="bg-background border-0 gap-10"
    //           formatter={(value, name) => {
    //             // ensure value is a number (formatter may receive undefined)
    //             const numericValue = Number(value ?? 0);
    //             const amount = formatAmount(
    //               numericValue,
    //               settings?.currency || "USD",
    //             ).displayAmount;
    //             const label = name === "expense" ? "Expense" : name;
    //             return (
    //               <span className="flex items-center gap-2">
    //                 <span className="bg-accent rounded-full size-3" />
    //                 <span>
    //                   {label}: {amount}
    //                 </span>
    //               </span>
    //             );
    //           }}
    //         />
    //       }
    //       cursor={false}
    //     />
    //     <XAxis
    //       stroke="white"
    //       dataKey="month"
    //       type="category"
    //       tickLine={false}
    //       axisLine={false}
    //       tickMargin={8}
    //       tickFormatter={(value) => value.slice(0, 3)}
    //     />
    //     <YAxis
    //       stroke="white"
    //       dataKey="expense"
    //       tickLine={false}
    //       axisLine={false}
    //       tickMargin={20}
    //     />
    //   </BarChart>
    // </ChartContainer>
  );
};

export default ExpenseChart;
