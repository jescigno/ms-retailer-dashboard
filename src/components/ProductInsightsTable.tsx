const rows = [
  {
    theme: "Outdoor",
    attrs: "4 Attributes",
    products: [
      { name: "Classic Smart Watch", score: "52.5%", change: "+19.8%", emoji: "⌚" },
      { name: "Neo Flask", score: "47.6%", change: "+23.1%", emoji: "🧴" },
      { name: "Smart Mediator", score: "35.3%", change: "+15.7%", emoji: "🎧" },
    ],
  },
  {
    theme: "Comfort",
    attrs: null,
    products: [
      { name: "Purple Rain Jacket", score: "83.1%", change: "+25.9%", emoji: "🧥" },
      { name: "Jiu Jitsu Top", score: "76.6%", change: "+8.3%", emoji: "👕" },
      { name: "Stretch Bands", score: "57.2%", change: "+12.6%", emoji: "🔗" },
    ],
  },
  {
    theme: "Durability",
    attrs: null,
    products: [
      { name: "Smart Rope", score: "74.9%", change: "+13.6%", emoji: "🪢" },
      { name: "Master Tote Bag", score: "60.3%", change: "+5.7%", emoji: "👜" },
      { name: "15lb Weights", score: "59.8%", change: "-16.5%", emoji: "🏋️" },
    ],
  },
  {
    theme: "Fit",
    attrs: null,
    products: [
      { name: "Under Sports Shorts", score: "56.2%", change: "+21.3%", emoji: "🩲" },
      { name: "Soft Purple Earbuds", score: "51.4%", change: "-9.9%", emoji: "🎧" },
      { name: "Jiu Jitsu Uniform", score: "43.5%", change: "+15.4%", emoji: "🥋" },
    ],
  },
  {
    theme: "Support",
    attrs: null,
    products: [
      { name: "Cycle Shoes", score: "41.7%", change: "+6.6%", emoji: "👟" },
      { name: "Endurance Cycle Road Bike", score: "40.5%", change: "+11.2%", emoji: "🚴" },
      { name: "Master Yoga Mat", score: "37.2%", change: "-22.4%", emoji: "🧘" },
    ],
  },
];

function ChangeText({ val }: { val: string }) {
  const up = val.startsWith("+");
  return (
    <span className={`text-xs font-semibold ${up ? "text-[#4ade80]" : "text-[#f87171]"}`}>{val}</span>
  );
}

export default function ProductInsightsTable() {
  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-lg">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div>
          <p className="text-white text-sm font-semibold">Product Insights</p>
          <p className="text-white/40 text-xs mt-0.5">Search results by product</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-white/50 border border-white/10 rounded px-2 py-1 hover:border-white/30 transition-colors">
          Models <span className="text-[10px]">▾</span>
        </button>
      </div>

      {/* Header row */}
      <div className="grid grid-cols-[160px_1fr_1fr_1fr] px-6 py-2.5 border-b border-white/10">
        <div className="flex items-center gap-1 text-white/40 text-xs cursor-pointer hover:text-white/60">
          Theme <span className="text-[10px]">⇅</span>
        </div>
        {["#1", "#2", "#3"].map((h) => (
          <div key={h} className="text-white/40 text-xs">{h}</div>
        ))}
      </div>

      {rows.map((row, ri) => (
        <div
          key={row.theme}
          className={`grid grid-cols-[160px_1fr_1fr_1fr] px-6 py-4 ${ri < rows.length - 1 ? "border-b border-white/5" : ""}`}
        >
          <div>
            <p className="text-white text-sm font-medium">{row.theme}</p>
            {row.attrs && <p className="text-white/30 text-xs mt-0.5">{row.attrs}</p>}
          </div>
          {row.products.map((p) => (
            <div key={p.name} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-white/8 border border-white/10 flex items-center justify-center text-base shrink-0">
                {p.emoji}
              </div>
              <div>
                <p className="text-white/80 text-xs leading-tight">{p.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-white text-xs font-semibold">{p.score}</span>
                  <ChangeText val={p.change} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
