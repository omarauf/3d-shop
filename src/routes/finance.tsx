import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import toolsData from "@/data/tools.json";

export const Route = createFileRoute("/finance")({
  component: FinancePage,
});

// A brutalist, industrial finance dashboard
function FinancePage() {
  // Inputs
  const [electricityRate, setElectricityRate] = useState(0.15); // $/kWh
  const [powerDraw, setPowerDraw] = useState(250); // Watts
  const [filamentPrice, setFilamentPrice] = useState(20); // $/kg
  const [printWeight, setPrintWeight] = useState(150); // grams per average print
  const [printTime, setPrintTime] = useState(4); // hours per average print
  const [salePrice, setSalePrice] = useState(35); // $ per printed unit
  const [failureRate, setFailureRate] = useState(10); // %

  // Constant for printer lifespan (hours)
  const PRINTER_LIFESPAN_HOURS = 5000;

  // Calculate Base CapEx from tools & equipment
  const initialCapex = useMemo(() => {
    return toolsData.reduce((acc, tool) => acc + (tool.price || 0), 0);
  }, []);

  const printerCost = toolsData.find((t) => t.item === "bambu-lab-p2s")?.price || 949;

  // Scenarios
  const scenarios = [
    { description: "20% Utilization", hoursPerDay: 4.8, name: "Hobbyist" },
    { description: "50% Utilization", hoursPerDay: 12, name: "Side Hustle" },
    { description: "85% Utilization", hoursPerDay: 20.4, name: "Print Farm Lite" },
  ];

  // Calculations per scenario
  const calculateScenario = (hoursPerDay: number) => {
    const hoursPerMonth = hoursPerDay * 30;
    const printsPerMonth = hoursPerMonth / printTime;
    const successfulPrints = printsPerMonth * (1 - failureRate / 100);

    const totalFilamentKg = (printsPerMonth * printWeight) / 1000;
    const monthlyFilamentCost = totalFilamentKg * filamentPrice;

    const monthlyElectricityKwh = (hoursPerMonth * powerDraw) / 1000;
    const monthlyElectricityCost = monthlyElectricityKwh * electricityRate;

    // Depreciation
    const monthlyDepreciation = (hoursPerMonth / PRINTER_LIFESPAN_HOURS) * printerCost;

    const monthlyOpex = monthlyFilamentCost + monthlyElectricityCost + monthlyDepreciation;

    // Cost per print
    const costPerPrint = printsPerMonth > 0 ? monthlyOpex / printsPerMonth : 0;

    // Revenue
    const monthlyRevenue = successfulPrints * salePrice;

    const monthlyNetProfit = monthlyRevenue - monthlyOpex;

    return {
      costPerPrint,
      hoursPerMonth,
      monthlyDepreciation,
      monthlyElectricityCost,
      monthlyFilamentCost,
      monthlyNetProfit,
      monthlyOpex,
      monthlyRevenue,
      successfulPrints,
    };
  };

  const activeScenario = calculateScenario(12); // Side Hustle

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

  // Margin Analysis
  const costBreakdown = {
    depreciation: (activeScenario.monthlyDepreciation / activeScenario.monthlyRevenue) * 100 || 0,
    materials: (activeScenario.monthlyFilamentCost / activeScenario.monthlyRevenue) * 100 || 0,
    power: (activeScenario.monthlyElectricityCost / activeScenario.monthlyRevenue) * 100 || 0,
  };
  const profitMargin =
    100 - costBreakdown.materials - costBreakdown.power - costBreakdown.depreciation;

  // Tools breakdown
  const toolsByCategory = useMemo(() => {
    const categories: Record<string, { total: number; items: typeof toolsData }> = {};
    toolsData.forEach((tool) => {
      if (!categories[tool.category]) {
        categories[tool.category] = { items: [], total: 0 };
      }
      categories[tool.category].items.push(tool);
      categories[tool.category].total += tool.price;
    });
    return categories;
  }, []);

  return (
    <article className="min-h-screen bg-[#faf9f6]">
      {/* Header */}
      <header className="border-black border-b-2 bg-black px-6 py-16 text-white md:py-24">
        <p className="mb-4 flex items-center gap-4 font-bold text-gray-300 text-sm uppercase tracking-widest">
          <span className="inline-block h-0.5 w-8 bg-gray-300"></span>
          Ops / Finance Core
        </p>
        <h1 className="mb-8 font-black text-6xl uppercase leading-[0.85] tracking-tighter md:text-8xl lg:text-9xl">
          Financial <br /> Projections
        </h1>
        <p className="max-w-3xl font-light text-gray-300 text-xl leading-relaxed md:text-2xl">
          Strategic Capital & Operating Expenditure Analysis System
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Sidebar */}
        <div className="flex flex-col space-y-8 border-black border-r-2 bg-gray-100 p-6 md:p-10 lg:col-span-4">
          <div className="space-y-8 border-2 border-black bg-white p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            <h2 className="mb-6 border-black border-b-2 pb-4 font-black text-2xl uppercase tracking-tighter">
              System Parameters
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="font-bold text-black text-sm uppercase">Filament ($/kg)</Label>
                <span className="font-bold font-mono text-black text-sm">
                  ${filamentPrice.toFixed(2)}
                </span>
              </div>
              <Slider
                max={50}
                min={10}
                step={1}
                value={[filamentPrice]}
                onValueChange={(v) => setFilamentPrice(v[0])}
                className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="font-bold text-black text-sm uppercase">Power ($/kWh)</Label>
                <span className="font-bold font-mono text-black text-sm">
                  ${electricityRate.toFixed(2)}
                </span>
              </div>
              <Slider
                max={0.5}
                min={0.05}
                step={0.01}
                value={[electricityRate]}
                onValueChange={(v) => setElectricityRate(v[0])}
                className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
              />
            </div>
            <div className="space-y-3">
              <Label className="font-bold text-black text-sm uppercase">Power Draw (W)</Label>
              <Input
                type="number"
                value={powerDraw}
                onChange={(e) => setPowerDraw(Number(e.target.value))}
                className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="font-bold text-black text-sm uppercase">Failure Rate (%)</Label>
                <span className="font-bold font-mono text-black text-sm">{failureRate}%</span>
              </div>
              <Slider
                max={30}
                min={0}
                step={1}
                value={[failureRate]}
                onValueChange={(v) => setFailureRate(v[0])}
                className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
              />
            </div>

            <Separator className="h-0.5 bg-black" />

            <div className="space-y-3">
              <Label className="font-bold text-black text-sm uppercase">Avg Print Weight (g)</Label>
              <Input
                type="number"
                value={printWeight}
                onChange={(e) => setPrintWeight(Number(e.target.value))}
                className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
              />
            </div>

            <div className="space-y-3">
              <Label className="font-bold text-black text-sm uppercase">Avg Print Time (hr)</Label>
              <Input
                type="number"
                value={printTime}
                onChange={(e) => setPrintTime(Number(e.target.value))}
                className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
              />
            </div>

            <div className="space-y-3">
              <Label className="font-bold text-black text-sm uppercase">
                Target Sale Price ($)
              </Label>
              <Input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(Number(e.target.value))}
                className="rounded-none border-2 border-black bg-white font-bold font-mono text-green-600 text-lg focus:border-black focus-visible:outline-none focus-visible:ring-0"
              />
            </div>
          </div>

          <div className="border-2 border-black bg-black p-6 text-white shadow-[4px_4px_0px_rgba(200,200,200,1)]">
            <div className="mb-2 font-mono text-gray-400 text-xs uppercase">
              Initial CapEx Override
            </div>
            <div className="font-black font-mono text-4xl text-white tracking-tighter">
              ${initialCapex.toFixed(0)}
            </div>
            <p className="mt-2 font-bold text-gray-400 text-xs uppercase tracking-widest">
              Driven by Tools & Equipment
            </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="space-y-12 p-6 md:p-12 lg:col-span-8">
          {/* Scenarios Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {scenarios.map((s, idx) => {
              const data = calculateScenario(s.hoursPerDay);
              const paybackMonths = Math.ceil(initialCapex / data.monthlyNetProfit);
              const isProfitable = data.monthlyNetProfit > 0;

              return (
                <div
                  key={idx}
                  className="flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]"
                >
                  <div className="border-black border-b-2 bg-black p-4 text-white">
                    <span className="mb-2 inline-block border border-gray-600 px-2 py-1 font-mono text-[10px] uppercase">
                      {s.description}
                    </span>
                    <h3 className="font-black text-xl uppercase tracking-tighter">{s.name}</h3>
                  </div>
                  <div className="flex grow flex-col justify-between p-4">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-x-2 gap-y-4">
                        <div className="space-y-1">
                          <p className="font-bold text-[10px] text-gray-500 uppercase tracking-widest">
                            Monthly OPEX
                          </p>
                          <p className="font-bold font-mono text-sm">
                            ${data.monthlyOpex.toFixed(2)}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-[10px] text-gray-500 uppercase tracking-widest">
                            Cost/Print
                          </p>
                          <p className="font-bold font-mono text-sm">
                            ${data.costPerPrint.toFixed(2)}
                          </p>
                        </div>
                        <div className="col-span-2 space-y-1 border-2 border-black bg-gray-100 p-3">
                          <p className="mb-1 font-bold text-[10px] text-black uppercase tracking-widest">
                            Estimated Net Profit
                          </p>
                          <p
                            className={`font-black font-mono text-2xl tracking-tighter ${isProfitable ? "text-green-600" : "text-red-600"}`}
                          >
                            {isProfitable ? "+" : ""}${data.monthlyNetProfit.toFixed(0)}
                            <span className="font-sans text-gray-500 text-xs tracking-normal">
                              /mo
                            </span>
                          </p>
                        </div>
                        <div className="col-span-2 space-y-1 border-gray-300 border-t-2 border-dashed pt-2">
                          <p className="flex justify-between font-bold text-[10px] text-gray-600 uppercase tracking-widest">
                            <span>Payback Period</span>
                            <span
                              className={
                                isProfitable && paybackMonths <= 12 ? "text-black" : "text-gray-400"
                              }
                            >
                              {isProfitable ? `${paybackMonths} months` : "N/A"}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Break-even Chart */}
          <div className="flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            <div className="flex flex-col items-start justify-between gap-4 border-black border-b-2 bg-gray-100 p-4 md:flex-row md:items-center md:p-6">
              <h2 className="font-black text-2xl uppercase tracking-tighter">
                12-Month Projection
              </h2>
              <div className="flex gap-4 font-bold text-black text-xs uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <div className="h-3 w-3 border border-black bg-gray-300"></div> Cost
                </span>
                <span className="flex items-center gap-2">
                  <div className="h-3 w-3 border border-black bg-green-500"></div> Revenue
                </span>
              </div>
            </div>
            <div className="h-100 max-h-100 p-6">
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
                    type="step"
                    dataKey="Total Cost"
                    stroke="#000"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorCost)"
                  />
                  <Area
                    type="step"
                    dataKey="Total Revenue"
                    stroke="#22c55e"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Initial CAPEX Breakdown */}
            <div className="flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <div className="flex items-end justify-between border-black border-b-2 bg-black p-6 text-white">
                <div className="space-y-1">
                  <h3 className="font-black text-xl uppercase tracking-tighter">
                    Capital Expenditure
                  </h3>
                  <p className="font-bold text-[10px] text-gray-400 uppercase tracking-widest">
                    Hardware Ledger
                  </p>
                </div>
                <div className="font-black font-mono text-2xl tracking-tighter">
                  ${initialCapex.toFixed(2)}
                </div>
              </div>
              <div className="p-0">
                <ScrollArea className="h-75 w-full bg-white text-black">
                  {Object.entries(toolsByCategory).map(([category, { total, items }]) => (
                    <div key={category} className="border-gray-200 border-b-2 last:border-0">
                      <div className="sticky top-0 z-10 flex items-center justify-between border-black border-b-2 bg-gray-100 px-6 py-2">
                        <span className="font-bold text-black text-xs uppercase tracking-widest">
                          {category}
                        </span>
                        <span className="font-bold font-mono text-black text-sm">
                          ${total.toFixed(2)}
                        </span>
                      </div>
                      <div className="divide-y divide-gray-200">
                        {items.map((tool, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between px-6 py-3 transition-colors hover:bg-gray-50"
                          >
                            <div className="flex items-center gap-3">
                              {tool.image ? (
                                <div className="h-8 w-8 shrink-0 overflow-hidden border-2 border-black bg-white">
                                  <img
                                    src={tool.image}
                                    alt={tool.title}
                                    className="h-full w-full object-cover mix-blend-multiply"
                                  />
                                </div>
                              ) : (
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black bg-gray-200">
                                  <div className="h-2 w-2 bg-black"></div>
                                </div>
                              )}
                              <span className="font-bold text-black text-sm tracking-tight">
                                {tool.title}
                              </span>
                            </div>
                            <span className="shrink-0 font-bold font-mono text-gray-600 text-sm">
                              ${tool.price.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </ScrollArea>
              </div>
            </div>

            {/* Margin Analysis Progress Bar */}
            <div className="flex flex-col overflow-hidden border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
              <div className="space-y-8 p-6 md:p-8">
                <div className="flex items-end justify-between border-black border-b-2 pb-6">
                  <div className="space-y-1">
                    <h3 className="font-black text-2xl uppercase tracking-tighter">
                      Margin Topography
                    </h3>
                    <p className="font-bold text-gray-500 text-xs uppercase tracking-widest">
                      Per-dollar unit economics
                    </p>
                  </div>
                  <div className="font-black font-mono text-3xl text-black tracking-tighter">
                    ${activeScenario.costPerPrint.toFixed(2)}{" "}
                    <span className="font-bold font-sans text-gray-500 text-sm tracking-widest">
                      OPEX/UNIT
                    </span>
                  </div>
                </div>

                <div className="flex h-12 w-full border-2 border-black bg-gray-100 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  <div
                    style={{ width: `${Math.max(costBreakdown.materials, 0)}%` }}
                    className="flex h-full items-center justify-center overflow-hidden border-black border-r-2 bg-blue-600 transition-all"
                    title="Materials"
                  ></div>
                  <div
                    style={{ width: `${Math.max(costBreakdown.power, 0)}%` }}
                    className="flex h-full items-center justify-center overflow-hidden border-black border-r-2 bg-yellow-400 transition-all"
                    title="Power"
                  ></div>
                  <div
                    style={{ width: `${Math.max(costBreakdown.depreciation, 0)}%` }}
                    className="flex h-full items-center justify-center overflow-hidden border-black border-r-2 bg-red-500 transition-all"
                    title="Depreciation"
                  ></div>
                  <div
                    style={{ width: `${Math.max(profitMargin, 0)}%` }}
                    className="flex h-full items-center justify-center overflow-hidden bg-green-400 transition-all"
                    title="Net Margin"
                  ></div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="flex flex-col gap-1 border-blue-600 border-l-4 pl-4">
                    <div className="font-bold text-gray-500 text-xs uppercase tracking-widest">
                      Materials
                    </div>
                    <span className="font-black font-mono text-black text-xl">
                      {costBreakdown.materials.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-yellow-400 border-l-4 pl-4">
                    <div className="font-bold text-gray-500 text-xs uppercase tracking-widest">
                      Power
                    </div>
                    <span className="font-black font-mono text-black text-xl">
                      {costBreakdown.power.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-red-500 border-l-4 pl-4">
                    <div className="font-bold text-gray-500 text-xs uppercase tracking-widest">
                      Depreciation
                    </div>
                    <span className="font-black font-mono text-black text-xl">
                      {costBreakdown.depreciation.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-green-400 border-l-4 pl-4">
                    <div className="font-bold text-gray-500 text-xs uppercase tracking-widest">
                      Net Margin
                    </div>
                    <span className="font-black font-mono text-black text-xl">
                      {Math.max(profitMargin, 0).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
