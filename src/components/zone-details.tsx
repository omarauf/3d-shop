export type ZoneInfo = {
  id: string;
  title: string;
  description: string;
  features: string[];
  recommendations: string[];
};

export function ZoneDetails({ zone }: { zone: ZoneInfo | null }) {
  if (!zone) {
    return (
      <div className="flex h-full min-h-75 w-full items-center justify-center rounded-lg border bg-gray-50 p-6 text-center text-gray-500">
        Select a zone on the floor plan to view details.
      </div>
    );
  }

  return (
    <div className="min-h-75 w-full rounded-lg border bg-white p-6 text-gray-900 shadow-sm">
      <h2 className="mb-2 font-bold text-2xl">{zone.title}</h2>
      <p className="mb-6 text-gray-600">{zone.description}</p>

      <h3 className="mb-3 font-semibold text-lg">Features & Setup</h3>
      <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
        {zone.features.map((feature, i) => (
          <li key={i}>{feature}</li>
        ))}
      </ul>

      <h3 className="mb-3 font-semibold text-lg">Recommendations</h3>
      <ul className="list-disc space-y-2 pl-5 text-gray-700">
        {zone.recommendations.map((rec, i) => (
          <li key={i}>{rec}</li>
        ))}
      </ul>
    </div>
  );
}
