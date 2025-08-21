"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { barChartSetup } from "@/data/chart-data";
import { useTheme } from "next-themes";

const BarComponent = ({
  data,
  chartConfig,
}: {
  data: object[];
  chartConfig: ChartConfig;
}) => {
  const { theme } = useTheme();

  return (
    <ChartContainer
      config={chartConfig}
      className="max-h-[70vh] w-full bg-purple-300/10 dark:bg-slate-800/20 p-4 mt-8"
    >
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />

        <XAxis
          dataKey="product_category"
          tickLine={false}
          tickMargin={5}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />

        <YAxis axisLine={true} />

        <ChartTooltip content={<ChartTooltipContent />} />

        <ChartLegend content={<ChartLegendContent />} />

        {barChartSetup &&
          barChartSetup.length > 0 &&
          barChartSetup.map((bar) => (
            <Bar
              key={bar.id}
              dataKey={bar.id}
              radius={4}
              fill={theme === "light" ? bar.lightColor : bar.darkColor}
            />
          ))}
      </BarChart>
    </ChartContainer>
  );
};

export default BarComponent;
