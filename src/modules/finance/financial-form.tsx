import { useStore } from "@tanstack/react-form";
import { withForm } from "@/components/form";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { financeFormOptions } from "./form-options";
import { getCost } from "./utils";

export const FinancialForm = withForm({
  ...financeFormOptions,
  render: ({ form }) => {
    const values = useStore(form.store, (state) => state.values);
    const { initialCapex } = getCost();

    return (
      <div className="flex flex-col space-y-8 border-black border-r-2 bg-gray-100 p-6 md:p-10 lg:col-span-4">
        <div className="space-y-8 border-2 border-black bg-white p-6 shadow-[4px_4px_0px_rgba(0,0,0,1)]">
          <h2 className="mb-6 border-black border-b-2 pb-4 font-black text-2xl uppercase tracking-tighter">
            System Parameters
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="font-bold text-black text-sm uppercase">Filament ($/kg)</Label>
              <span className="font-bold font-mono text-black text-sm">
                ${values.filamentPrice.toFixed(2)}
              </span>
            </div>

            <form.AppField name="filamentPrice">
              {(field) => (
                <field.Slider
                  max={50}
                  min={10}
                  step={1}
                  className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
                />
              )}
            </form.AppField>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="font-bold text-black text-sm uppercase">Power ($/kWh)</Label>
              <span className="font-bold font-mono text-black text-sm">
                ${values.electricityRate.toFixed(2)}
              </span>
            </div>
            <form.AppField name="electricityRate">
              {(field) => (
                <field.Slider
                  max={1}
                  min={0.05}
                  step={0.01}
                  className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
                />
              )}
            </form.AppField>
          </div>
          <div className="space-y-3">
            <form.AppField name="powerDraw">
              {(field) => (
                <field.Number
                  label="Power Draw (W)"
                  className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
                  classNames={{ label: "font-bold text-black text-sm uppercase" }}
                />
              )}
            </form.AppField>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="font-bold text-black text-sm uppercase">Failure Rate (%)</Label>
              <span className="font-bold font-mono text-black text-sm">{values.failureRate}%</span>
            </div>
            <form.AppField name="failureRate">
              {(field) => (
                <field.Slider
                  max={30}
                  min={0}
                  step={1}
                  className="[&_[data-orientation=horizontal]>span:first-child]:bg-black **:[[role=slider]]:border-2 **:[[role=slider]]:border-black **:[[role=slider]]:bg-white **:[[role=track]]:bg-gray-200"
                />
              )}
            </form.AppField>
          </div>

          <Separator className="h-0.5 bg-black" />

          <div className="space-y-3">
            <form.AppField name="printWeight">
              {(field) => (
                <field.Number
                  label="Avg Print Weight (g)"
                  className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
                  classNames={{ label: "font-bold text-black text-sm uppercase" }}
                />
              )}
            </form.AppField>
          </div>

          <div className="space-y-3">
            <form.AppField name="printTime">
              {(field) => (
                <field.Number
                  label="Avg Print Time (hr)"
                  className="rounded-none border-2 border-black bg-white font-mono text-black focus:border-black focus-visible:outline-none focus-visible:ring-0"
                  classNames={{ label: "font-bold text-black text-sm uppercase" }}
                />
              )}
            </form.AppField>
          </div>

          <div className="space-y-3">
            <form.AppField name="salePrice">
              {(field) => (
                <field.Number
                  label="Target Sale Price ($)"
                  className="rounded-none border-2 border-black bg-white font-bold font-mono text-green-600 text-lg focus:border-black focus-visible:outline-none focus-visible:ring-0"
                  classNames={{ label: "font-bold text-black text-sm uppercase" }}
                />
              )}
            </form.AppField>
          </div>
        </div>

        <div className="border-2 border-black bg-black p-6 text-white shadow-[4px_4px_0px_rgba(200,200,200,1)]">
          <div className="mb-2 font-mono text-gray-400 text-xs uppercase">
            Initial CapEx Override
          </div>
          <div className="font-black font-mono text-4xl text-white tracking-tighter">
            ${initialCapex.toFixed(0)}
          </div>
          <p className="mt-2 font-bold text-gray-400 text-xs uppercase tracking-widest">
            Driven by Tools & Equipment
          </p>
        </div>
      </div>
    );
  },
});
