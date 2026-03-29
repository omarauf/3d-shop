import { useStore } from "@tanstack/react-form";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useAppForm } from "@/components/form";
import { CapitalExpenditure } from "@/modules/finance/capital-expenditure";
import { FinanceChart } from "@/modules/finance/finance-chart";
import { FinancialForm } from "@/modules/finance/financial-form";
import { financeFormOptions } from "@/modules/finance/form-options";
import { MarginAnalysis } from "@/modules/finance/margin-analysis";
import { Scenario } from "@/modules/finance/scenario";

export const Route = createFileRoute("/finance")({
  component: FinancePage,
});

// A brutalist, industrial finance dashboard
function FinancePage() {
  const form = useAppForm(financeFormOptions);
  const values = useStore(form.store, (state) => state.values);

  const [hoursPerDay, setHoursPerDay] = useState<number>(12);

  // Scenarios
  const scenarios = [
    { description: "20% Utilization", hoursPerDay: 4.8, name: "Hobbyist" },
    { description: "50% Utilization", hoursPerDay: 12, name: "Side Hustle" },
    { description: "85% Utilization", hoursPerDay: 20.4, name: "Print Farm Lite" },
  ];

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
        <FinancialForm form={form} />

        {/* Main Content Area */}
        <div className="space-y-12 p-6 md:p-12 lg:col-span-8">
          {/* Scenarios Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {scenarios.map((s, idx) => (
              <Scenario
                key={idx}
                values={values}
                isSelected={hoursPerDay === s.hoursPerDay}
                onClick={() => setHoursPerDay(s.hoursPerDay)}
                {...s}
              />
            ))}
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
              <FinanceChart values={values} hoursPerDay={hoursPerDay} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Initial CAPEX Breakdown */}
            <CapitalExpenditure />

            {/* Margin Analysis Progress Bar */}
            <MarginAnalysis values={values} />
          </div>
        </div>
      </div>
    </article>
  );
}
