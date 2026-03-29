import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ZoneDetails, type ZoneInfo } from "@/components/zone-details";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/layout")({
  component: RouteComponent,
});

function RouteComponent() {
  const [activeZone, setActiveZone] = useState<string | null>(null);

  return (
    <div className="container mx-auto min-h-screen p-4 md:p-8">
      <div className="mx-auto mb-8 max-w-4xl text-center">
        <h1 className="mb-3 font-bold text-4xl tracking-tight">Shop Layout & Zoning</h1>
        <p className="text-gray-600 text-lg">
          Interactive map of the optimal plant layout. Select a zone directly on the map to view
          technical requirements and setup recommendations.
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 lg:flex-row">
        {/* Floor Plan Visualizer */}
        <div className="flex flex-[1.5] flex-col items-center">
          <h2 className="mb-4 font-bold text-xl">Interactive Floor Plan</h2>
          <div className="relative mx-auto aspect-2/3 w-full max-w-sm overflow-hidden rounded-sm border-4 border-gray-800 bg-gray-50 p-2 shadow-xl">
            {/* Top partitioned rooms (Zone A secondary / Zone C Studio) */}
            <div className="absolute top-0 left-0 flex h-[25%] w-full border-gray-800 border-b-4">
              <div
                className={cn(
                  "flex flex-[1.5] cursor-pointer items-center justify-center border-gray-800 border-r-4 transition-all duration-200 hover:-translate-y-1",
                  activeZone === "A"
                    ? "bg-blue-200 shadow-inner"
                    : "bg-blue-100 hover:bg-blue-200/80",
                )}
                onClick={() => setActiveZone("A")}
              >
                <div className="text-center">
                  <span className="block font-bold text-blue-900">Zone A</span>
                  <span className="text-blue-800 text-xs">The Lab / Main</span>
                </div>
              </div>
              <div
                className={cn(
                  "flex flex-1 cursor-pointer items-center justify-center transition-all duration-200 hover:-translate-y-1",
                  activeZone === "C"
                    ? "bg-purple-200 shadow-inner"
                    : "bg-purple-100 hover:bg-purple-200/80",
                )}
                onClick={() => setActiveZone("C")}
              >
                <div className="text-center">
                  <span className="block font-bold text-purple-900">Zone C</span>
                  <span className="text-purple-800 text-xs">The Studio</span>
                </div>
              </div>
            </div>

            {/* Main open room Area */}
            <div className="absolute top-[25%] left-0 h-[75%] w-full p-4">
              {/* Zone B: Creative Hub */}
              <div
                className={cn(
                  "absolute bottom-6 left-6 flex h-[30%] w-2/5 cursor-pointer items-center justify-center rounded-lg border-2 border-green-600 border-dashed transition-all duration-200 hover:scale-105",
                  activeZone === "B" ? "bg-green-200" : "bg-green-50 hover:bg-green-100",
                )}
                onClick={() => setActiveZone("B")}
              >
                <div className="text-center">
                  <span className="block font-bold text-green-900">Zone B</span>
                  <span className="text-green-800 text-xs">Creative Hub</span>
                </div>
              </div>

              {/* Entrance Indicator Door */}
              <div className="absolute bottom-0 left-10 h-3 w-24 rounded-t-md bg-gray-400 opacity-80"></div>
              <span className="absolute bottom-3 left-12 font-bold text-[10px] text-gray-500 tracking-wider">
                ENTRANCE
              </span>
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="flex flex-1 flex-col justify-start">
          <ZoneDetails zone={activeZone ? zones[activeZone] : null} />
        </div>
      </div>
    </div>
  );
}

const zones: Record<string, ZoneInfo> = {
  A: {
    description: "Located along the top wall (499cm stretch). This is the core production area.",
    features: [
      "2x Bambu Lab P2S Combo printers",
      "Heavy, stable workbench for printers",
      "Assembly table adjacent for Linear Workflow (Print → Remove → Assemble)",
      "High ventilation requirements (extractor fan recommended if using ABS/ASA)",
    ],
    id: "A",
    recommendations: [
      "Use wall space above printers for filament racks",
      "Use a high-quality UPS for stable power",
      "Cool white light for precision assembly work",
    ],
    title: "Zone A: The Lab (Production & Assembly)",
  },
  B: {
    description:
      "Located near the left window/entrance area. This is where CAD work and customer greetings happen.",
    features: [
      "PC desk setup for CAD and design work",
      "Customer meeting point for ready and custom designs",
      "High visibility facing the entrance",
    ],
    id: "B",
    recommendations: ["Keep area clean and presentable for customers"],
    title: "Zone B: The Creative Hub (Design & Admin)",
  },
  C: {
    description: "Located in the partitioned room. Controlled environment for content creation.",
    features: [
      "Dedicated backdrop for recording",
      "Controlled lighting environment (away from main window glare)",
      "Sound isolation from the main printer lab",
    ],
    id: "C",
    recommendations: [
      "Use softboxes or LED panels with adjustable warm/neutral light",
      "Set up for timelapse videos of the printers from this angle",
    ],
    title: "Zone C: The Studio (Video Recording)",
  },
};
