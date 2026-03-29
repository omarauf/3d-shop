import type { FinanceFormValues } from "./form-options";
import { calculateScenario, getCost } from "./utils";

type Props = {
  values: FinanceFormValues;
};

export function MarginAnalysis({ values }: Props) {
  const { printerCost } = getCost();

  const activeScenario = calculateScenario({
    hoursPerDay: 12,
    printerCost,
    values,
  });

  // Margin Analysis
  const costBreakdown = {
    depreciation: (activeScenario.monthlyDepreciation / activeScenario.monthlyRevenue) * 100 || 0,
    materials: (activeScenario.monthlyFilamentCost / activeScenario.monthlyRevenue) * 100 || 0,
    power: (activeScenario.monthlyElectricityCost / activeScenario.monthlyRevenue) * 100 || 0,
  };
  const profitMargin =
    100 - costBreakdown.materials - costBreakdown.power - costBreakdown.depreciation;

  return (
    <div className="flex flex-col overflow-hidden border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
      <div className="space-y-8 p-6 md:p-8">
        <div className="flex items-end justify-between border-black border-b-2 pb-6">
          <div className="space-y-1">
            <h3 className="font-black text-2xl uppercase tracking-tighter">Margin Topography</h3>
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
            <div className="font-bold text-gray-500 text-xs uppercase tracking-widest">Power</div>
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
  );
}
