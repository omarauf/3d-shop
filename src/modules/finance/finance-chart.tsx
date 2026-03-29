import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { FinanceFormValues } from "./form-options";
import { calculateScenario, getCost } from "./utils";

type Props = {
  values: FinanceFormValues;
  hoursPerDay: number;
};

export function FinanceChart({ values, hoursPerDay }: Props) {
  const { initialCapex, printerCost } = getCost();

  const activeScenario = calculateScenario({
    hoursPerDay,
    printerCost,
    values,
  });

  const chartData = useMemo(() => {
    let cumulativeCost = initialCapex;
    let cumulativeRevenue = 0;
    const data = [];

    for (let month = 0; month <= 12; month++) {
      if (month === 0) {
        data.push({
          month: "M0",
          "Total Cost": Math.round(cumulativeCost),
          "Total Revenue": 0,
        });
        continue;
      }
      cumulativeCost += activeScenario.monthlyOpex;
      cumulativeRevenue += activeScenario.monthlyRevenue;

      data.push({
        month: `M${month}`,
        "Total Cost": Math.round(cumulativeCost),
        "Total Revenue": Math.round(cumulativeRevenue),
      });
    }
    return data;
  }, [initialCapex, activeScenario]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ bottom: 0, left: 0, right: 30, top: 10 }}>
        <defs>
          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#d1d5db" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#d1d5db" stopOpacity={0.1} />
          </linearGradient>
          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e5e7eb" />
        <XAxis
          dataKey="month"
          stroke="#000"
          tick={{
            fill: "#000",
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: "bold",
          }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#000"
          tick={{
            fill: "#000",
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: "bold",
          }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `$${v}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#fff",
            border: "2px solid #000",
            borderRadius: "0",
            boxShadow: "4px 4px 0px rgba(0,0,0,1)",
            fontFamily: "monospace",
            fontSize: "12px",
            fontWeight: "bold",
          }}
          itemStyle={{ color: "#000" }}
        />
        <Area
          type="linear"
          dataKey="Total Cost"
          stroke="#000"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorCost)"
        />
        <Area
          type="linear"
          dataKey="Total Revenue"
          stroke="#22c55e"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorRev)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
