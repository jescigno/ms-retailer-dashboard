"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const data = [
  { date: "Oct 31", value: 72 },
  { date: "Nov 10", value: 80 },
  { date: "Nov 20", value: 76 },
  { date: "Nov 30", value: 85 },
  { date: "Dec 10", value: 82 },
  { date: "Dec 20", value: 88 },
  { date: "Dec 31", value: 90 },
];

export default function BrandVisibilityCard() {
  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white text-sm font-semibold">Brand Visibility</p>
          <p className="text-white/40 text-xs mt-0.5">How often Arena appears in AI answers</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-white/50 border border-white/10 rounded px-2 py-1 hover:border-white/30 transition-colors">
          Models <span className="text-[10px]">▾</span>
        </button>
      </div>

      <div>
        <p className="text-white/50 text-xs mb-1">Visibility Score</p>
        <div className="flex items-end gap-3">
          <span className="text-white text-4xl font-bold">89.8%</span>
          <span className="text-[#4ade80] text-xs mb-1.5 border border-[#4ade80]/30 bg-[#4ade80]/10 px-2 py-0.5 rounded-full">
            +2% vs last month
          </span>
        </div>
      </div>

      <div className="relative h-44">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="date"
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              ticks={["Oct 31", "Nov 30", "Dec 31"]}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{ background: "#222", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, fontSize: 11 }}
              labelStyle={{ color: "rgba(255,255,255,0.5)" }}
              itemStyle={{ color: "#4ade80" }}
            />
            <ReferenceLine y={75} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <ReferenceLine y={50} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <ReferenceLine y={25} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#4ade80"
              strokeWidth={2}
              dot={{ r: 3, fill: "#4ade80", strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
        {/* +75% annotation */}
        <div className="absolute left-[46%] top-[48%] text-[#4ade80] text-xs font-semibold pointer-events-none">
          +75%
        </div>
      </div>
    </div>
  );
}
