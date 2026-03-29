import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import toolsData from "@/data/tools.json";
import { useLocalStorage } from "@/lib/use-local-storage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calculator")({
  component: Calculator,
});

function Calculator() {
  // === STATE: CAPEX ===
  const [printerCost, setPrinterCost] = useLocalStorage("printerCost", 500);
  const [upgradesCost, setUpgradesCost] = useLocalStorage("upgradesCost", 0);

  // Track selected tools by index or item ID
  const [selectedTools, setSelectedTools] = useLocalStorage<string[]>(
    "selectedTools",
    toolsData.filter((t) => t.category === "Tier-1").map((t) => t.item),
  );

  // === STATE: OPEX ===
  const [electricityRate, setElectricityRate] = useLocalStorage("electricityRate", 0.15);
  const [printerWatts, setPrinterWatts] = useLocalStorage("printerWatts", 150);
  const [failureRatePercentage, setFailureRatePercentage] = useLocalStorage("failureRate", 10);
  const [maintenanceLifecycleCost, setMaintenanceLifecycleCost] = useLocalStorage("maintRate", 10);

  // === STATE: Print Details ===
  const [printHours, setPrintHours] = useState(2.5);
  const [modelWeight, setModelWeight] = useState(50);
  const [supportWeight, setSupportWeight] = useState(10);
  const [filamentPriceKg, setFilamentPriceKg] = useLocalStorage("filamentPrice", 20);
  const [salePrice, setSalePrice] = useState(15.0);

  // === CALCULATIONS ===
  const toolsCost = useMemo(() => {
    return selectedTools.reduce((acc, toolId) => {
      const tool = toolsData.find((t) => t.item === toolId);
      return acc + (tool?.price || 0);
    }, 0);
  }, [selectedTools]);

  const totalCapex = Number(printerCost) + toolsCost + Number(upgradesCost);

  const totalWeight = Number(modelWeight) + Number(supportWeight);
  const filamentCost = (totalWeight / 1000) * Number(filamentPriceKg);
  const electricityCost =
    (Number(printerWatts) / 1000) * Number(printHours) * Number(electricityRate);
  const maintenanceCost = (Number(maintenanceLifecycleCost) / 100) * Number(printHours);

  const baseOperatingCost = filamentCost + electricityCost + maintenanceCost;
  const totalItemCost = baseOperatingCost * (1 + Number(failureRatePercentage) / 100);

  const profitPerItem = Number(salePrice) - totalItemCost;
  const breakEvenUnits = profitPerItem > 0 ? Math.ceil(totalCapex / profitPerItem) : Infinity;

  // Handlers
  const toggleTool = (toolId: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId],
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-background bg-size-[24px_24px] pb-24 text-foreground">
      <div className="mx-auto max-w-400 p-4 md:p-8 xl:p-12">
        {/* Header */}
        <header className="mb-10 flex animate-fade-in-down flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1
              className="font-black font-heading text-4xl text-primary uppercase tracking-tight md:text-5xl"
              style={{ textShadow: "0 0 15px var(--primary)" }}
            >
              Calculator
            </h1>
            <p className="mt-1 border-primary border-l-2 pl-2 font-mono text-muted-foreground text-sm uppercase tracking-widest">
              Total Cost & Break-Even Projection
            </p>
          </div>
          <Badge
            variant="outline"
            className="w-fit self-start border-primary/30 bg-background/50 font-mono text-primary backdrop-blur-sm md:self-end"
          >
            v2.4.1 [LIVE]
          </Badge>
        </header>

        {/* CSS GRID LAYOUT */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Panel: Global Settings */}
          <div
            className="animate-fade-in-up space-y-6 lg:col-span-3"
            style={{ animationDelay: "100ms" }}
          >
            <Card className="border border-border bg-card/90 shadow-xl backdrop-blur-md">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between font-heading text-sm uppercase tracking-wider">
                  <span>Initial Investment</span>
                  <span className="font-mono text-primary">${totalCapex.toFixed(2)}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="font-mono text-muted-foreground text-xs">
                    Printer Cost ($)
                  </Label>
                  <Input
                    type="number"
                    className="border-primary/20 bg-background/50 font-mono transition-all focus-visible:border-primary focus-visible:ring-primary"
                    value={printerCost}
                    onChange={(e) => setPrinterCost(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono text-muted-foreground text-xs">Upgrades ($)</Label>
                  <Input
                    type="number"
                    className="border-primary/20 bg-background/50 font-mono transition-all focus-visible:ring-primary"
                    value={upgradesCost}
                    onChange={(e) => setUpgradesCost(Number(e.target.value))}
                  />
                </div>

                <Separator className="my-4 bg-border/50" />

                <div className="space-y-2">
                  <Label className="flex justify-between font-mono text-muted-foreground text-xs">
                    <span>Tooling</span>
                    <span className="text-primary">${toolsCost.toFixed(2)}</span>
                  </Label>
                  <ScrollArea className="h-[200px] rounded-md border border-border/50 bg-background/30 p-2">
                    <div className="space-y-3">
                      {toolsData.map((tool) => (
                        <div key={tool.item} className="flex items-start space-x-2">
                          <Checkbox
                            id={tool.item}
                            checked={selectedTools.includes(tool.item)}
                            onCheckedChange={() => toggleTool(tool.item)}
                            className="mt-1 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                          />
                          <div
                            className="grid flex-1 cursor-pointer gap-1.5 leading-none"
                            onClick={() => toggleTool(tool.item)}
                          >
                            <label
                              htmlFor={tool.item}
                              className="line-clamp-1 cursor-pointer font-medium text-xs leading-tight"
                            >
                              {tool.title}
                            </label>
                            <p className="font-mono text-[10px] text-muted-foreground">
                              ${tool.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card/90 backdrop-blur-md">
              <CardHeader className="pb-4">
                <CardTitle className="font-heading text-sm uppercase tracking-wider">
                  Operating Constants
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="font-mono text-muted-foreground text-xs">
                    Elec. Rate ($/kWh)
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    className="border-primary/20 bg-background/50 font-mono focus-visible:ring-primary"
                    value={electricityRate}
                    onChange={(e) => setElectricityRate(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono text-muted-foreground text-xs">
                    Printer Power (W)
                  </Label>
                  <Input
                    type="number"
                    className="border-primary/20 bg-background/50 font-mono focus-visible:ring-primary"
                    value={printerWatts}
                    onChange={(e) => setPrinterWatts(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono text-muted-foreground text-xs">
                    Cost per 100h / Wear ($)
                  </Label>
                  <Input
                    type="number"
                    className="border-primary/20 bg-background/50 font-mono focus-visible:ring-primary"
                    value={maintenanceLifecycleCost}
                    onChange={(e) => setMaintenanceLifecycleCost(Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <Label className="font-mono text-muted-foreground text-xs">
                      Failure Buffer (%)
                    </Label>
                    <span className="font-mono text-primary text-xs">{failureRatePercentage}%</span>
                  </div>
                  <Slider
                    value={[failureRatePercentage]}
                    max={50}
                    step={1}
                    onValueChange={(val) => setFailureRatePercentage(val[0])}
                    className="py-2"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Panel: Job Params */}
          <div
            className="animate-fade-in-up space-y-6 lg:col-span-5"
            style={{ animationDelay: "200ms" }}
          >
            <Card className="relative overflow-hidden border-primary/30 border-t-2 border-t-primary bg-card/90 shadow-[0_0_30px_rgba(var(--primary),0.05)] backdrop-blur-md">
              {/* Scanline effect */}
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(var(--primary),0.05)_1px,transparent_1px)] bg-size-[100%_4px] opacity-20"></div>

              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-bold font-heading text-lg uppercase tracking-widest">
                  <div
                    className="h-2 w-2 animate-pulse rounded-full bg-primary"
                    style={{ boxShadow: "0 0 8px var(--primary)" }}
                  ></div>
                  Job Parameters
                </CardTitle>
                <CardDescription className="font-mono text-xs">
                  Configure the specific print to calculate unit costs.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-muted-foreground text-xs uppercase">
                      Model Weight
                    </Label>
                    <div className="relative">
                      <Input
                        type="number"
                        className="h-12 border-border bg-background pr-8 pl-4 font-mono text-lg transition-colors focus-visible:border-primary focus-visible:ring-primary"
                        value={modelWeight}
                        onChange={(e) => setModelWeight(Number(e.target.value))}
                      />
                      <span className="absolute top-1/2 right-3 -translate-y-1/2 font-mono text-muted-foreground text-xs">
                        g
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-mono text-muted-foreground text-xs uppercase">
                      Support Weight
                    </Label>
                    <div className="relative">
                      <Input
                        type="number"
                        className="h-12 border-border bg-background pr-8 pl-4 font-mono text-lg transition-colors focus-visible:border-primary focus-visible:ring-primary"
                        value={supportWeight}
                        onChange={(e) => setSupportWeight(Number(e.target.value))}
                      />
                      <span className="absolute top-1/2 right-3 -translate-y-1/2 font-mono text-muted-foreground text-xs">
                        g
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-mono text-muted-foreground text-xs uppercase">
                    Print Time
                  </Label>
                  <div className="relative">
                    <Input
                      type="number"
                      step="0.1"
                      className="h-12 border-border bg-background pr-12 pl-4 font-mono text-lg transition-colors focus-visible:border-primary focus-visible:ring-primary"
                      value={printHours}
                      onChange={(e) => setPrintHours(Number(e.target.value))}
                    />
                    <span className="absolute top-1/2 right-3 -translate-y-1/2 font-mono text-muted-foreground text-xs">
                      hrs
                    </span>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="grid grid-cols-2 gap-4 rounded-lg border border-border/50 bg-muted/30 p-4">
                  <div className="space-y-2">
                    <Label className="font-mono text-muted-foreground text-xs uppercase">
                      Spool Cost
                    </Label>
                    <div className="relative">
                      <span className="absolute top-1/2 left-3 -translate-y-1/2 font-mono text-muted-foreground text-xs">
                        $
                      </span>
                      <Input
                        type="number"
                        step="1"
                        className="border-border bg-background pl-7 font-mono transition-colors focus-visible:border-primary focus-visible:ring-primary"
                        value={filamentPriceKg}
                        onChange={(e) => setFilamentPriceKg(Number(e.target.value))}
                      />
                      <span className="absolute top-1/2 right-3 -translate-y-1/2 font-mono text-[10px] text-muted-foreground">
                        /kg
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 font-mono text-xs uppercase">
                      Sale Price
                      <span className="rounded bg-primary/10 px-1 py-0.5 font-bold text-[10px] text-primary">
                        RRP
                      </span>
                    </Label>
                    <div className="relative">
                      <span className="absolute top-1/2 left-3 -translate-y-1/2 font-bold font-mono text-primary text-sm">
                        $
                      </span>
                      <Input
                        type="number"
                        step="1"
                        className="border-primary/30 bg-primary/5 pl-7 font-bold font-mono text-primary transition-all focus-visible:border-primary focus-visible:ring-primary"
                        value={salePrice}
                        onChange={(e) => setSalePrice(Number(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Micro Breakdown */}
            <div className="grid grid-cols-3 gap-3">
              <div
                className="flex flex-col justify-center rounded-lg border border-border/50 border-l-2 bg-card/60 p-4 backdrop-blur-sm"
                style={{ borderLeftColor: "var(--color-chart-1)" }}
              >
                <span className="mb-1 font-mono text-[10px] text-muted-foreground uppercase">
                  Filament
                </span>
                <span className="font-medium font-mono text-sm">${filamentCost.toFixed(2)}</span>
              </div>
              <div
                className="flex flex-col justify-center rounded-lg border border-border/50 border-l-2 bg-card/60 p-4 backdrop-blur-sm"
                style={{ borderLeftColor: "var(--color-chart-3)" }}
              >
                <span className="mb-1 font-mono text-[10px] text-muted-foreground uppercase">
                  Power
                </span>
                <span className="font-medium font-mono text-sm">${electricityCost.toFixed(2)}</span>
              </div>
              <div
                className="flex flex-col justify-center rounded-lg border border-border/50 border-l-2 bg-card/60 p-4 backdrop-blur-sm"
                style={{ borderLeftColor: "var(--color-chart-5)" }}
              >
                <span className="mb-1 font-mono text-[10px] text-muted-foreground uppercase">
                  Wear
                </span>
                <span className="font-medium font-mono text-sm">${maintenanceCost.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Readouts */}
          <div
            className="animate-fade-in-up space-y-6 lg:col-span-4"
            style={{ animationDelay: "300ms" }}
          >
            {/* Massive Cost Readout */}
            <Card className="relative flex min-h-55 items-center justify-center overflow-hidden border border-border bg-card shadow-xl backdrop-blur-md">
              <div className="pointer-events-none absolute top-0 right-0 -mt-16 -mr-16 h-48 w-48 rounded-full bg-primary/10 blur-[50px]"></div>

              <CardContent className="z-10 m-0 flex w-full flex-col items-center justify-center p-8 text-center">
                <p className="mb-2 w-full border-border/50 border-b pb-2 font-bold font-mono text-muted-foreground text-xs uppercase tracking-widest">
                  Total Unit Cost
                </p>
                <div
                  className="flex items-start justify-center text-primary filter"
                  style={{ filter: "drop-shadow(0 0 15px rgba(var(--primary), 0.5))" }}
                >
                  <span className="mt-3 font-mono text-3xl opacity-80">$</span>
                  <span className="font-black font-mono text-7xl tabular-nums leading-none tracking-tighter md:text-[5.5rem]">
                    {totalItemCost.toFixed(2)}
                  </span>
                </div>
                <div className="mt-6 flex items-center gap-2 rounded border border-border/50 bg-muted/30 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive"></span>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    Inc. {failureRatePercentage}% failure buffer
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Profit Margin Readout */}
            <Card className="border border-border bg-card/90 shadow-sm backdrop-blur-md">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="mb-1 font-mono text-muted-foreground text-xs uppercase">
                    Gross Profit / Unit
                  </p>
                  <p
                    className={cn(
                      "font-bold font-mono text-2xl tracking-tight",
                      profitPerItem > 0 ? "text-primary" : "text-destructive",
                    )}
                  >
                    {profitPerItem > 0 ? "+" : ""}${profitPerItem.toFixed(2)}
                  </p>
                </div>
                <div className="mx-4 h-12 w-px bg-border/50"></div>
                <div className="text-right">
                  <p className="mb-1 font-mono text-muted-foreground text-xs uppercase">Margin</p>
                  <p className="font-bold font-mono text-2xl text-foreground">
                    {salePrice > 0 ? Math.round((profitPerItem / salePrice) * 100) : 0}%
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Break-Even Callout & Chart */}
            <Card className="border-primary/20 bg-card/90 bg-linear-to-b from-card to-primary/5 shadow-md backdrop-blur-md">
              <CardContent className="relative p-6">
                <p className="mb-3 flex justify-between border-primary/20 border-b pb-2 font-bold font-mono text-primary text-xs uppercase tracking-widest">
                  <span>Break-Even Target</span>
                  <span className="opacity-70">CAPEX: ${totalCapex.toFixed(0)}</span>
                </p>

                <div className="mt-4 mb-6 flex items-end gap-3">
                  <span className="font-black font-heading text-6xl text-foreground tabular-nums leading-none drop-shadow-sm">
                    {breakEvenUnits === Infinity || breakEvenUnits < 0 ? "N/A" : breakEvenUnits}
                  </span>
                  <span className="mb-1 font-bold font-heading text-lg text-muted-foreground uppercase tracking-widest">
                    Units
                  </span>
                </div>

                {/* Custom CSS Intersection Chart */}
                <div className="relative mt-8 h-44 w-full overflow-visible border-border/60 border-b-2 border-l-2 font-mono text-[10px]">
                  {/* Y Axis Label */}
                  <span className="absolute bottom-0 -left-2 -translate-x-full text-muted-foreground opacity-50">
                    $0
                  </span>
                  <span className="absolute top-0 -left-2 -translate-x-full text-muted-foreground opacity-50">
                    ${totalCapex}
                  </span>
                  {/* X Axis Label */}
                  <span className="absolute right-0 bottom-0 mt-1 translate-y-full text-muted-foreground opacity-50">
                    Units
                  </span>

                  {breakEvenUnits > 0 && breakEvenUnits !== Infinity ? (
                    <>
                      {/* Lines drawn purely with SVG overlay */}
                      <svg
                        className="absolute inset-0 h-full w-full overflow-visible"
                        preserveAspectRatio="none"
                      >
                        {/* Cost Line (starts high at Capex, slope goes up but visually flat compared to revenue) 
                            Start: 0 units, Y = Capex (rendered as top)
                            End: BE*2 units, Y = 2*BE Cost
                        */}
                        <line
                          x1="0"
                          y1="70%"
                          x2="100%"
                          y2="20%"
                          stroke="oklch(var(--destructive))"
                          strokeWidth="2"
                          className="opacity-75 drop-shadow-[0_0_2px_rgba(0,0,0,0.5)]"
                        />
                        {/* Revenue Line (starts at 0, slope is SalePrice) */}
                        <line
                          x1="0"
                          y1="100%"
                          x2="100%"
                          y2="0%"
                          stroke="var(--primary)"
                          strokeWidth="2"
                          className="drop-shadow-[0_0_4px_var(--primary)]"
                        />
                        {/* Intersection Point */}
                        <circle
                          cx="50%"
                          cy="45%"
                          r="4"
                          fill="var(--primary)"
                          className="animate-pulse shadow-[0_0_8px_var(--primary)]"
                        />
                        <circle
                          cx="50%"
                          cy="45%"
                          r="8"
                          fill="var(--primary)"
                          fillOpacity="0.2"
                          className="animate-ping"
                        />

                        {/* Break Even Vertical Line */}
                        <line
                          x1="50%"
                          y1="0"
                          x2="50%"
                          y2="100%"
                          stroke="var(--primary)"
                          strokeOpacity="0.5"
                          strokeDasharray="4 4"
                        />
                      </svg>

                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-primary/20 bg-primary/10 px-2 py-0.5 font-bold text-primary text-xs shadow-[0_0_10px_rgba(var(--primary),0.1)] backdrop-blur-md">
                        BE: {breakEvenUnits}
                      </span>
                    </>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      No profit margin. Increase sale price.
                    </div>
                  )}

                  {/* Legend */}
                  <div className="absolute right-0 -bottom-10 flex gap-4">
                    <span className="flex items-center gap-1.5 opacity-80">
                      <span className="h-0.5 w-2.5 rounded-full bg-destructive"></span> Total Cost
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-0.5 w-2.5 rounded-full bg-primary shadow-[0_0_4px_var(--primary)]"></span>{" "}
                      Revenue
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
