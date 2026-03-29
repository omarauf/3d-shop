import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/case-study")({
  component: CaseStudy,
});

function CaseStudy() {
  return (
    <article className="min-h-screen pb-24">
      {/* Hero Section */}
      <header className="grid grid-cols-1 items-end gap-8 border-black border-b-2 px-6 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-8">
          <p className="mb-4 flex items-center gap-4 font-bold text-black text-sm uppercase tracking-widest">
            <span className="inline-block h-[2px] w-8 bg-black"></span>
            Startup Case Study
          </p>
          <h1 className="font-black text-6xl uppercase leading-[0.85] tracking-tighter md:text-8xl lg:text-9xl">
            The Modern <br /> 3D Print Shop
          </h1>
        </div>
        <div className="font-medium text-base leading-relaxed md:col-span-4 md:border-black md:border-l-2 md:pl-8">
          A blueprint for launching a high-performance 3D printing business. From ready-made
          production to custom prototyping, this case study outlines the operational, financial, and
          strategic foundations of a modern micro-factory.
        </div>
      </header>

      {/* Grid Layout for Content */}
      <div className="grid grid-cols-1 border-black border-b-2 lg:grid-cols-12">
        {/* Left Column: Core Sections */}
        <div className="flex flex-col border-black lg:col-span-8 lg:border-r-2">
          <Section number="01" title="Overview & Business Model">
            <p className="mb-8 font-medium text-xl leading-snug md:text-2xl">
              We operate a hybrid model leveraging high-speed FDM production. The core engine runs
              on dual <strong>Bambu Lab P2S Combo</strong> systems, allowing continuous parallel
              printing of multi-color or diverse material jobs.
            </p>
            <div className="grid gap-8 border-black border-t pt-8 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 font-bold text-sm uppercase tracking-wider">
                  Revenue Stream A
                </h4>
                <p>
                  <strong>B2C Retail:</strong> Printing ready-made designs, functional parts, and
                  internet-viral pieces directly for consumers.
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-bold text-sm uppercase tracking-wider">
                  Revenue Stream B
                </h4>
                <p>
                  <strong>B2B Prototyping:</strong> End-to-end design and physical realization for
                  businesses utilizing our workstation and CAD expertise.
                </p>
              </div>
            </div>
          </Section>

          <Section borderTop number="02" title="Services Overview">
            <ul className="grid gap-x-8 gap-y-4 font-medium text-lg sm:grid-cols-2">
              <li className="flex gap-4 border-gray-300 border-b pb-4">
                <span className="font-mono text-gray-400">01</span> Print Ready-Made Designs
              </li>
              <li className="flex gap-4 border-gray-300 border-b pb-4">
                <span className="font-mono text-gray-400">02</span> Rapid Prototyping
              </li>
              <li className="flex gap-4 border-gray-300 border-b pb-4 sm:border-0 sm:pb-0">
                <span className="font-mono text-gray-400">03</span> Custom CAD Design
              </li>
              <li className="flex gap-4">
                <span className="font-mono text-gray-400">04</span> Post-Processing & Assembly
              </li>
            </ul>
          </Section>

          <Section borderTop number="03" title="Workspace & Workflow">
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-4 font-bold text-sm uppercase tracking-widest">
                  Physical Layout
                </h3>
                <ul className="space-y-3 bg-black p-6 font-mono text-sm text-white leading-relaxed">
                  <li>➔ [Zone A] Printing Area</li>
                  <li>➔ [Zone B] Assembly Workspace</li>
                  <li>➔ [Zone C] Design Workstation (PC)</li>
                  <li>➔ [Zone D] Video Recording Studio</li>
                </ul>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="mb-4 font-bold text-sm uppercase tracking-widest">
                  Process Pipeline
                </h3>
                <ol className="relative ml-3 space-y-6 border-black border-l">
                  <li className="pl-6">
                    <span className="absolute top-1.5 -left-[6.5px] h-3 w-3 bg-black"></span>
                    <strong className="mb-1 block">Intake & Slicing</strong>
                    <span className="text-gray-600 text-sm">
                      Model verification, orientation, and slicing in Bambu Studio.
                    </span>
                  </li>
                  <li className="pl-6">
                    <span className="absolute top-1.5 -left-[6.5px] h-3 w-3 bg-black"></span>
                    <strong className="mb-1 block">Production</strong>
                    <span className="text-gray-600 text-sm">
                      Automated queue management across the dual P2S network.
                    </span>
                  </li>
                  <li className="pl-6">
                    <span className="absolute top-1.5 -left-[6.5px] h-3 w-3 border-2 border-black bg-white"></span>
                    <strong className="mb-1 block">Finishing</strong>
                    <span className="text-gray-600 text-sm">
                      Support removal, heat-setting inserts, and QA checks.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </Section>
        </div>

        {/* Right Column: Financials & Strategy */}
        <aside className="flex flex-col bg-gray-100 lg:col-span-4">
          <Section number="04" title="Financials & Pricing" compact>
            <div className="space-y-8">
              <div>
                <h4 className="mb-3 font-bold text-gray-500 text-xs uppercase tracking-wider">
                  Cost Breakdown (OPEX)
                </h4>
                <div className="space-y-2 border-black border-l-2 pl-4 font-mono text-sm">
                  <div className="flex justify-between">
                    <span>Filament (PLA/PETG)</span>
                    <span>Variable</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Machine Depreciation</span>
                    <span>Fixed</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Power & Utilities</span>
                    <span>Variable</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Platform Fees</span>
                    <span>10-15%</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="mb-3 font-bold text-gray-500 text-xs uppercase tracking-wider">
                  Pricing Strategy
                </h4>
                <p className="text-sm leading-relaxed">
                  Formula: Material Cost + Print Time Rate ($/hr) + Setup/Post-processing Fee.
                  Custom design work is billed at an hourly engineering rate prior to print
                  production.
                </p>
              </div>
            </div>
          </Section>

          <div className="flex-grow border-black border-t p-6 md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="font-mono text-gray-500 text-xs">05</span>
              <h2 className="font-bold text-lg uppercase tracking-tighter">Content Strategy</h2>
            </div>
            <p className="mb-6 text-sm leading-relaxed">
              Marketing is driven by a dedicated Video Studio integrated into the workspace. The
              goal is to document the process, generating organic top-of-funnel traffic through
              process timelapses, educational CAD breakdowns, and product reveals.
            </p>
            <div className="bg-black p-4 text-center font-mono text-white text-xs uppercase tracking-wider">
              Watch The Process
            </div>
          </div>
        </aside>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="border-black border-r border-b-2 p-6 md:border-r-2 md:border-b-0 md:p-12">
          <h2 className="mb-4 font-bold text-xl uppercase tracking-tighter">Risks & Challenges</h2>
          <ul className="list-inside list-disc space-y-4 pl-2 font-medium text-sm leading-relaxed marker:text-black">
            <li>Downtime from machine maintenance or clogs</li>
            <li>Fluctuating material costs and supply chain delays</li>
            <li>Market saturation in low-end retail printing</li>
            <li>Environmental safety (fumes, ventilation requirements)</li>
          </ul>
        </div>
        <div className="p-6 md:p-12">
          <h2 className="mb-4 font-bold text-xl uppercase tracking-tighter">
            Growth Opportunities
          </h2>
          <p className="font-medium text-sm leading-relaxed">
            Vertical scaling via adding advanced material capabilities (Nylon, PC via enclosures).
            Horizontal scaling by expanding the printer farm from 2 to 10+ machines. Moving towards
            B2B subscription models for recurring prototyping services.
          </p>
        </div>
      </div>
    </article>
  );
}

function Section({
  number,
  title,
  children,
  borderTop = false,
  compact = false,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
  borderTop?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      className={`p-6 ${compact ? "md:p-8" : "md:p-12 md:pl-20"} ${borderTop ? "border-black border-t-2" : ""}`}
    >
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-bold font-mono text-2xl text-gray-300">{number}</span>
        <h2 className="font-bold text-2xl uppercase tracking-tighter md:text-3xl">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}
