import toolsData from "@/data/tools.json";
import { PRINTER_LIFESPAN_HOURS } from "./constant";
import type { FinanceFormValues } from "./form-options";

export function calculateScenario(data: {
  hoursPerDay: number;
  values: FinanceFormValues;
  printerCost: number;
}) {
  const { hoursPerDay, values, printerCost } = data;
  const hoursPerMonth = hoursPerDay * 30;
  const printsPerMonth = hoursPerMonth / values.printTime;
  const successfulPrints = printsPerMonth * (1 - values.failureRate / 100);

  const totalFilamentKg = (printsPerMonth * values.printWeight) / 1000;
  const monthlyFilamentCost = totalFilamentKg * values.filamentPrice;

  const monthlyElectricityKwh = (hoursPerMonth * values.powerDraw) / 1000;
  const monthlyElectricityCost = monthlyElectricityKwh * values.electricityRate;

  // Depreciation
  const monthlyDepreciation = (hoursPerMonth / PRINTER_LIFESPAN_HOURS) * printerCost;

  const monthlyOpex = monthlyFilamentCost + monthlyElectricityCost + monthlyDepreciation;

  // Cost per print
  const costPerPrint = printsPerMonth > 0 ? monthlyOpex / printsPerMonth : 0;

  // Revenue
  const monthlyRevenue = successfulPrints * values.salePrice;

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
}

// Calculate Base CapEx from tools & equipment
export function getCost() {
  const initialCapex = toolsData.reduce((acc, tool) => acc + (tool.price || 0), 0);

  const printerCost = toolsData.find((t) => t.item === "bambu-lab-p2s")?.price || 949;

  return {
    initialCapex,
    printerCost,
  };
}
