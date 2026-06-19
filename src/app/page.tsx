import Sidebar from "@/components/Sidebar";
import BrandVisibilityCard from "@/components/BrandVisibilityCard";
import ImproveCard from "@/components/ImproveCard";
import ShopperPersonasCard from "@/components/ShopperPersonasCard";
import TopicOverviewCard from "@/components/TopicOverviewCard";
import ProductInsightsTable from "@/components/ProductInsightsTable";

const dateFilters = ["Last 24 hours", "Last 7 days", "Last 30 days", "Custom Range"];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] flex">
      <Sidebar />

      <main className="ml-52 flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-[#0f0f0f] border-b border-white/10 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <h1 className="text-white text-base font-semibold mr-4">Overview</h1>
            <div className="flex items-center gap-0.5">
              {dateFilters.map((f) => (
                <button
                  key={f}
                  className={`px-3 py-1.5 text-xs rounded transition-colors ${
                    f === "Last 7 days"
                      ? "bg-white/10 text-white"
                      : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {["All models", "Region", "Filter"].map((btn) => (
              <button
                key={btn}
                className="flex items-center gap-1.5 text-xs text-white/50 border border-white/10 rounded px-3 py-1.5 hover:border-white/30 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                {btn}
              </button>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="p-6 flex flex-col gap-6">
          {/* Top 2-col grid */}
          <div className="grid grid-cols-2 gap-6">
            <BrandVisibilityCard />
            <ImproveCard />
          </div>

          {/* Middle 2-col grid */}
          <div className="grid grid-cols-2 gap-6">
            <ShopperPersonasCard />
            <TopicOverviewCard />
          </div>

          {/* Product insights */}
          <ProductInsightsTable />
        </div>
      </main>
    </div>
  );
}
