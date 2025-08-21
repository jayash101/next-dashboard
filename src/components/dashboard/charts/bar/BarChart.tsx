import { chartData } from "@/data/chart-data";
import BarComponent from "./modules/BarComponent";
import { chartConfig } from "../chart.config";

export default function BarChart() {
  return <BarComponent data={chartData} chartConfig={chartConfig} />;
}
