import { createFileRoute } from "@tanstack/react-router";
import toolsData from "@/data/tools.json";

export const Route = createFileRoute("/tools")({
  component: ToolsPage,
});

function ToolsPage() {
  return (
    <article className="min-h-screen bg-[#faf9f6]">
      {/* Header */}
      <header className="border-black border-b-2 bg-black px-6 py-16 text-white md:py-24">
        <p className="mb-4 flex items-center gap-4 font-bold text-gray-300 text-sm uppercase tracking-widest">
          <span className="inline-block h-0.5 w-8 bg-gray-300"></span>
          Infrastructure & Inventory
        </p>
        <h1 className="mb-8 font-black text-6xl uppercase leading-[0.85] tracking-tighter md:text-8xl lg:text-9xl">
          Tools & <br /> Equipment
        </h1>
        <p className="max-w-3xl font-light text-gray-300 text-xl leading-relaxed md:text-2xl">
          A definitive manifest of hardware, hand tools, and safety equipment required to run a
          professional 3D printing micro-factory. Look beyond the printers.
        </p>
      </header>

      {/* Main Grid Floorplan */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Core Infrastructure (3/12 width) */}
        <div className="flex flex-col border-black border-r-2 bg-gray-100 lg:col-span-4">
          <div className="border-black border-b-2 p-6 md:p-10">
            <h2 className="mb-6 font-black text-2xl uppercase tracking-tighter">Core Equipment</h2>
            <div className="space-y-6">
              <div className="border-2 border-black bg-black p-6 text-white shadow-[4px_4px_0px_rgba(200,200,200,1)]">
                <h3 className="mb-6 font-bold text-xl uppercase tracking-wider">
                  Production Network
                </h3>
                <div className="grid grid-cols-1 gap-6">
                  {toolsData
                    .filter((t) => t.category === "Equipment-Production")
                    .map((tool) => (
                      <div
                        key={tool.item}
                        className="group relative border border-gray-800 bg-zinc-900 p-2 transition-colors hover:border-gray-500"
                      >
                        <div className="mb-3 aspect-video w-full overflow-hidden bg-black">
                          <img
                            src={tool.image}
                            alt={tool.title}
                            className="h-full w-full object-contain opacity-80 mix-blend-screen filter transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                          />
                        </div>
                        <p className="font-mono text-gray-300 text-xs uppercase tracking-tight group-hover:text-white">
                          {tool.title}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
              <div className="border-2 border-black bg-white p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <h3 className="mb-2 font-bold text-xl uppercase">Material Stock</h3>
                <ul className="space-y-2 font-mono text-gray-700 text-sm">
                  <li className="flex justify-between border-gray-200 border-b pb-1">
                    <span>PLA</span> <span>Main / Draft</span>
                  </li>
                  <li className="flex justify-between border-gray-200 border-b pb-1">
                    <span>PETG</span> <span>Functional</span>
                  </li>
                  <li className="flex justify-between border-gray-200 border-b pb-1">
                    <span>ABS / ASA</span> <span>Engineering</span>
                  </li>
                  <li className="flex justify-between border-0 border-gray-200 border-b pb-1">
                    <span>TPU</span> <span>Flexible</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grow border-black border-b-2 p-6 md:p-10 lg:border-b-0">
            <h2 className="mb-6 font-black text-2xl uppercase tracking-tighter">Workstations</h2>
            <div className="space-y-8">
              <div>
                <h3 className="mb-3 font-bold text-gray-500 text-sm uppercase tracking-widest">
                  CAD & Design
                </h3>
                <p className="mb-2 font-medium text-sm">
                  High-performance PC (32GB+ RAM) driving dual-monitor setup workflows.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <span className="bg-gray-200 px-2 py-1">Fusion 360</span>
                  <span className="bg-gray-200 px-2 py-1">Blender</span>
                  <span className="bg-gray-200 px-2 py-1">Bambu Studio</span>
                </div>
              </div>

              <div>
                <h3 className="mb-4 font-bold text-gray-500 text-sm uppercase tracking-widest">
                  Studio & Content
                </h3>
                <div className="mb-4">
                  {toolsData
                    .filter((t) => t.category === "Studio-Setup")
                    .map((tool) => (
                      <div
                        key={tool.item}
                        className="group relative border-2 border-black bg-white p-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-transform hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                      >
                        <div className="mb-2 aspect-video w-full overflow-hidden bg-gray-100">
                          <img
                            src={tool.image}
                            alt={tool.title}
                            className="h-full w-full object-contain opacity-90 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                          />
                        </div>
                        <p className="font-bold font-mono text-[10px] text-black uppercase">
                          {tool.title}
                        </p>
                      </div>
                    ))}
                </div>
                <ul className="list-inside list-[square] space-y-1 font-mono text-gray-700 text-xs">
                  <li>Softbox LED Lighting panels</li>
                  <li>Clean assembly backdrop</li>
                  <li>Shotgun Microphone</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-3 font-bold text-red-600 text-sm uppercase tracking-widest">
                  Safety & Environment
                </h3>
                <ul className="space-y-2 font-mono text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span> Active Ventilation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span> Fume Extractor
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">⚠</span> Fire Extinguisher
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hand Tools Directory (8/12 width) */}
        <div className="relative overflow-hidden p-6 md:p-12 lg:col-span-8">
          {/* subtle background graphic */}
          <div className="pointer-events-none absolute top-0 right-0 select-none p-12 text-right font-black text-9xl leading-none tracking-tighter opacity-5">
            TOOL
            <br />
            PRIORITY
            <br />
            MATRIX
          </div>

          <div className="relative z-10">
            <h2 className="mb-12 flex items-center gap-4 font-black text-4xl uppercase tracking-tighter">
              <span className="bg-black px-3 py-1 align-middle font-mono text-sm text-white tracking-normal">
                LOG
              </span>
              Tool Priority Matrix
            </h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Tier 1 */}
              <TierCard
                tier="01"
                title="Must-Have Tools"
                color="bg-red-600"
                textColor="text-red-600"
                borderColor="border-red-600"
                description="Zero compromise. Essential items required to safely remove and post-process modern 3D prints."
                items={toolsData.filter((t) => t.category === "Tier-1")}
              />

              {/* Tier 2 */}
              <TierCard
                tier="02"
                title="Assembly & Functions"
                color="bg-orange-500"
                textColor="text-orange-500"
                borderColor="border-orange-500"
                description="Unlocks professional functional parts and multi-component assemblies."
                items={toolsData.filter((t) => t.category === "Tier-2")}
              />

              {/* Tier 3 */}
              <TierCard
                tier="03"
                title="Finishing & Polish"
                color="bg-yellow-500"
                textColor="text-yellow-600"
                borderColor="border-yellow-500"
                description="Elevates raw extruded parts to premium end-use, retail-ready condition."
                items={toolsData.filter((t) => t.category === "Tier-3")}
              />

              {/* Tier 4 */}
              <TierCard
                tier="04"
                title="Efficiency & Advanced"
                color="bg-blue-600"
                textColor="text-blue-600"
                borderColor="border-blue-600"
                description="Scale and streamline repetitive processes to maximize throughput."
                items={toolsData.filter((t) => t.category === "Tier-4")}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function TierCard({
  tier,
  title,
  description,
  children,
  color,
  textColor,
  borderColor,
  items,
}: {
  tier: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  color: string;
  textColor: string;
  borderColor: string;
  items?: { category: string; image: string; item: string; title: string }[];
}) {
  return (
    <div
      className={`border-2 ${borderColor} flex flex-col bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-transform hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]`}
    >
      <div
        className={`p-4 ${color} flex items-center justify-between border-black border-b-2 text-white`}
      >
        <h3 className="font-bold text-sm uppercase tracking-wider">Tier {tier}</h3>
        <span className="font-black text-2xl leading-none opacity-30 mix-blend-overlay">
          {tier}
        </span>
      </div>
      <div className="grow p-6">
        <h4 className={`mb-2 font-black text-2xl uppercase tracking-tighter ${textColor}`}>
          {title}
        </h4>
        <p className="mb-8 font-medium text-gray-600 text-sm leading-relaxed">{description}</p>

        {items ? (
          <ul className="grid grid-cols-2 gap-4">
            {items.map((tool) => (
              <li key={tool.item} className="group relative flex flex-col items-center">
                <div className="mb-3 aspect-square w-full overflow-hidden border-2 border-transparent bg-gray-50 transition-all duration-300 group-hover:border-black group-hover:bg-white">
                  <img
                    src={tool.image}
                    alt={tool.title}
                    className="h-full w-full object-contain p-2 opacity-80 mix-blend-multiply filter transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                    loading="lazy"
                  />
                </div>
                <span className="w-full text-center font-bold font-mono text-[10px] text-gray-800 uppercase leading-tight transition-colors group-hover:text-black">
                  {tool.title}
                </span>
                {/* Decorative corner accents on hover */}
                <div className="absolute top-0 left-0 h-2 w-2 border-transparent border-t-2 border-l-2 transition-colors duration-300 group-hover:border-black"></div>
                <div className="absolute right-0 bottom-0 h-2 w-2 border-transparent border-r-2 border-b-2 transition-colors duration-300 group-hover:border-black"></div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="list-none space-y-2 font-mono text-sm">{children}</ul>
        )}
      </div>
    </div>
  );
}
