import Image from "next/image";
import ModelsDropdown from "./ModelsDropdown";

const rows = [
  {
    theme: "Outdoor",
    attrs: "4 Attributes",
    products: [
      { name: "Classic Smart Watch", score: "52.5%", change: "+19.8%", img: "/Images/Products/Outdoor-SmartWatch.png" },
      { name: "Neo Flask", score: "47.6%", change: "+23.1%", img: "/Images/Products/Outdoor-NeoFlask.png" },
      { name: "Smart Mediator", score: "35.3%", change: "+15.7%", img: "/Images/Products/Outdoor-SmartMeditator.png" },
    ],
  },
  {
    theme: "Comfort",
    attrs: null,
    products: [
      { name: "Purple Rain Jacket", score: "83.1%", change: "+25.9%", img: "/Images/Products/Comfort-PirpleRainJacket.png" },
      { name: "Jiu Jitsu Top", score: "76.6%", change: "+8.3%", img: "/Images/Products/Comfort-JiuJitsuTop.png" },
      { name: "Stretch Bands", score: "57.2%", change: "+12.6%", img: "/Images/Products/Comfort-StretchBands.png" },
    ],
  },
  {
    theme: "Durability",
    attrs: null,
    products: [
      { name: "Smart Rope", score: "74.9%", change: "+13.6%", img: "/Images/Products/Durability-SmartRope.png" },
      { name: "Master Tote Bag", score: "60.3%", change: "+5.7%", img: "/Images/Products/Durability-MasterToteBag.png" },
      { name: "15lb Weights", score: "59.8%", change: "-16.5%", img: "/Images/Products/Durability-15lcWeights.png" },
    ],
  },
  {
    theme: "Fit",
    attrs: null,
    products: [
      { name: "Under Sports Shorts", score: "56.2%", change: "+21.3%", img: "/Images/Products/Fit-UnderSportsShirts.png" },
      { name: "Soft Purple Earbuds", score: "51.4%", change: "-9.9%", img: "/Images/Products/Fit-SoftPurpleEarbuds.png" },
      { name: "Jiu Jitsu Uniform", score: "43.5%", change: "+15.4%", img: "/Images/Products/Fit-JiuJitsuUniform.png" },
    ],
  },
  {
    theme: "Support",
    attrs: null,
    products: [
      { name: "Cycle Shoes", score: "41.7%", change: "+6.6%", img: "/Images/Products/Support-CycleShoes.png" },
      { name: "Endurance Cycle Road Bike", score: "40.5%", change: "+11.2%", img: "/Images/Products/Support-EnduramceCycleRoadBike.png" },
      { name: "Master Yoga Mat", score: "37.2%", change: "-22.4%", img: "/Images/Products/Support-MasterYogaMat.png" },
    ],
  },
];

function ChangeText({ val }: { val: string }) {
  const up = val.startsWith("+");
  return (
    <span className={`text-xs font-semibold ${up ? "text-[#07D5A5]" : "text-[#E93323]"}`}>{val}</span>
  );
}

export default function ProductInsightsTable() {
  return (
    <div className="bg-[#1a1a1a] rounded-lg">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div>
          <p className="text-white text-[18px] font-semibold">Product Insights</p>
          <p className="text-white/40 text-base">Search results by product</p>
        </div>
        <ModelsDropdown />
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
              <div className="w-8 h-8 rounded overflow-hidden shrink-0 bg-white/5">
                <Image src={p.img} alt={p.name} width={32} height={32} className="w-full h-full object-cover" />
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
