import { formOptions } from "@tanstack/react-form";

export const financeFormOptions = formOptions({
  defaultValues: {
    electricityRate: 0.5, // $/kWh
    failureRate: 10, // %
    filamentPrice: 16, // $/kg
    powerDraw: 200, // Watts
    printTime: 4, // hours per average print
    printWeight: 150, // grams per average print
    salePrice: 35, // $ per printed unit
  },
});

export type FinanceFormValues = typeof financeFormOptions.defaultValues;
