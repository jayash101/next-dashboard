import React from "react";
import PieComponent from "./modules/PieComponent";
import { chartConfig } from "../chart.config";
import { chartData } from "@/data/chart-data";

const PieChart = () => {
  return (
    <section className="bg-purple-300/10 dark:bg-slate-800/20 mt-4">
      <PieComponent data={chartData} chartConfig={chartConfig} />
    </section>
  );
};

export default PieChart;
