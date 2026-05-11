const items = [
  ["Foundation", "CAPL begins with a commitment to responsible agribusiness and industrial reliability."],
  ["Manufacturing Scale", "Ethanol production capabilities expand with stronger process and quality systems."],
  ["Sustainability Integration", "Resource efficiency, compliance maturity, and agricultural linkages become core operating principles."],
  ["Renewable Future", "CAPL positions itself as a premium green energy manufacturing partner."]
];

export function Timeline() {
  return (
    <div className="grid gap-5">
      {items.map(([title, copy], index) => (
        <div key={title} className="grid gap-5 rounded border border-forest-900/10 bg-white p-6 shadow-sm sm:grid-cols-[90px_1fr] dark:border-white/10 dark:bg-white/8">
          <div className="font-display text-3xl font-black text-forest-700 dark:text-forest-100">{String(index + 1).padStart(2, "0")}</div>
          <div>
            <h3 className="font-display text-xl font-bold text-forest-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-graphite/68 dark:text-white/64">{copy}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
