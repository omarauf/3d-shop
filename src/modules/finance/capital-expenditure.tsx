import { useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import toolsData from "@/data/tools.json";
import { getCost } from "./utils";

export function CapitalExpenditure() {
  const { initialCapex } = getCost();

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
    <div className="flex flex-col border-2 border-black bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)]">
      <div className="flex items-end justify-between border-black border-b-2 bg-black p-6 text-white">
        <div className="space-y-1">
          <h3 className="font-black text-xl uppercase tracking-tighter">Capital Expenditure</h3>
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
                <span className="font-bold font-mono text-black text-sm">${total.toFixed(2)}</span>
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
  );
}
