import dayjs from "dayjs";

export const displayMonthsRange = (monthsToShow: number) => {
  const firstMonth = dayjs().subtract(monthsToShow - 1, "month");
  const lastMonth = dayjs();

  if (firstMonth.year() !== lastMonth.year()) {
    return `${firstMonth.format("MMMM YYYY")} - ${lastMonth.format("MMMM YYYY")}`;
  }

  return `${firstMonth.format("MMMM")} - ${lastMonth.format("MMMM YYYY")}`;
};
