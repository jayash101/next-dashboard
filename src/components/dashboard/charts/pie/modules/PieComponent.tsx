"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AF19FF",
  "#FF4560",
  "#19FF8A",
  "#FF9919",
  "#198AFF",
  "#FF19B4",
];

const tabTriggerValues = [
  { id: "q1_sales", label: "Q1 Sales" },
  { id: "q2_sales", label: "Q2 Sales" },
  { id: "q3_sales", label: "Q3 Sales" },
  { id: "q4_sales", label: "Q4 Sales" },
  { id: "online_sales", label: "Online Sales" },
  { id: "offline_sales", label: "Offline Sales" },
  { id: "total_sales", label: "Total Sales" },
  { id: "target_sales", label: "Target Sales" },
  { id: "actual_sales", label: "Actual Sales" },
];

const PieComponent = ({
  data,
  chartConfig,
}: {
  data: object[];
  chartConfig: ChartConfig;
}) => {
  return (
    <Tabs defaultValue="q1_sales" className="pt-6 space-y-6">
      <TabsList className="dark:bg-slate-600/50 bg-purple-600 mx-auto">
        {tabTriggerValues &&
          tabTriggerValues.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="text-white data-[state=active]:text-black dark:data-[state=active]:bg-sky-400"
            >
              {tab.label}
            </TabsTrigger>
          ))}
      </TabsList>

      {tabTriggerValues &&
        tabTriggerValues.map((tab) => (
          <TabsContent value={tab.id} key={tab.id}>
            <ChartContainer
              config={chartConfig}
              className="max-h-[60vh] w-full"
            >
              <PieChart accessibilityLayer data={data}>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={data}
                  dataKey={tab.id}
                  nameKey="product_category"
                  cx="50%"
                  cy="50%"
                  outerRadius={200}
                  fill="#822aad"
                  label={(entry) =>
                    `${
                      entry.product_category
                    }: $${entry.total_sales.toLocaleString()}`
                  }
                  className="w-fit"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </TabsContent>
        ))}
    </Tabs>
  );
};

export default PieComponent;
