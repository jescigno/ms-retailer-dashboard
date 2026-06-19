import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import BrandVisibilityCard from "@/components/BrandVisibilityCard";
import ImproveCard from "@/components/ImproveCard";
import ShopperPersonasCard from "@/components/ShopperPersonasCard";
import TopicOverviewCard from "@/components/TopicOverviewCard";
import ProductInsightsTable from "@/components/ProductInsightsTable";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] flex">
      <Sidebar />

      <main className="ml-52 flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-[#0f0f0f] border-b border-white/10 px-6 pt-[14px] pb-[12px] flex items-center justify-between">
          <div className="flex items-center gap-1">
            <h1 className="text-white text-base font-semibold">Overview</h1>
          </div>
          <div className="flex items-center gap-2">
            {["All models", "Region", "Filter"].map((btn) => (
              <button
                key={btn}
                className="flex items-center gap-1.5 text-xs text-white/50 bg-[#1F1F1F] rounded px-3 py-1.5 hover:text-white/80 transition-colors"
              >
                <Image src="/Icons/Filter.svg" alt="" width={12} height={12} className="invert opacity-40" />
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
