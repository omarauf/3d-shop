import { cn } from "@/lib/utils";
import type { FinanceFormValues } from "./form-options";
import { calculateScenario, getCost } from "./utils";

type Props = {
  hoursPerDay: number;
  values: FinanceFormValues;
  description: string;
  name: string;
  isSelected: boolean;
  onClick: () => void;
};

export function Scenario({ hoursPerDay, values, description, name, isSelected, onClick }: Props) {
  const { initialCapex, printerCost } = getCost();

  const data = calculateScenario({
    hoursPerDay: hoursPerDay,
    printerCost,
    values,
  });
  const paybackMonths = Math.ceil(initialCapex / data.monthlyNetProfit);
  const isProfitable = data.monthlyNetProfit > 0;

  return (
    <div className="flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]">
      <div
        className={cn(
          "flex cursor-pointer flex-row items-center justify-between border-black border-b-2 p-4 text-white",
          isSelected ? "bg-primary" : "bg-black",
        )}
        onClick={onClick}
      >
        <h3 className="font-black text-xl uppercase tracking-tighter">{name}</h3>
        <span className="mb-2 inline-block border border-gray-600 px-2 py-1 font-mono text-[10px] uppercase">
          {description}
        </span>
      </div>
      <div className="flex grow flex-col justify-between p-4">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-x-2 gap-y-4">
            <div className="space-y-1">
              <p className="font-bold text-[10px] text-gray-500 uppercase tracking-widest">
                Active Hours
              </p>
              <p className="font-bold font-mono text-sm">{hoursPerDay.toFixed(2)} hours</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-[10px] text-gray-500 uppercase tracking-widest">
                Monthly OPEX
              </p>
              <p className="font-bold font-mono text-sm">${data.monthlyOpex.toFixed(2)}</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-[10px] text-gray-500 uppercase tracking-widest">
                Cost/Print
              </p>
              <p className="font-bold font-mono text-sm">${data.costPerPrint.toFixed(2)}</p>
            </div>
            <div className="col-span-3 space-y-1 border-2 border-black bg-gray-100 p-3">
              <p className="mb-1 font-bold text-[10px] text-black uppercase tracking-widest">
                Estimated Net Profit
              </p>
              <p
                className={`font-black font-mono text-2xl tracking-tighter ${isProfitable ? "text-green-600" : "text-red-600"}`}
              >
                {isProfitable ? "+" : ""}${data.monthlyNetProfit.toFixed(0)}
                <span className="font-sans text-gray-500 text-xs tracking-normal">/mo</span>
              </p>
            </div>
            <div className="col-span-3 space-y-1 border-gray-300 border-t-2 border-dashed pt-2">
              <p className="flex justify-between font-bold text-[10px] text-gray-600 uppercase tracking-widest">
                <span>Payback Period</span>
                <span
                  className={isProfitable && paybackMonths <= 12 ? "text-black" : "text-gray-400"}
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
}
