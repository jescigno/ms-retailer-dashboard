"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import ModelsDropdown from "./ModelsDropdown";

const monthlyDates = new Set(["Sep 30", "Oct 31", "Nov 30", "Dec 31"]);

const data = [
  { date: "Sep 5",  value: 81 },
  { date: "Sep 10", value: 84 },
  { date: "Sep 15", value: 80 },
  { date: "Sep 20", value: 86 },
  { date: "Sep 25", value: 81 },
  { date: "Sep 30", value: 84 },
  { date: "Oct 5",  value: 88 },
  { date: "Oct 10", value: 82 },
  { date: "Oct 15", value: 90 },
  { date: "Oct 20", value: 83 },
  { date: "Oct 25", value: 87 },
  { date: "Oct 31", value: 86 },
  { date: "Nov 5",  value: 91 },
  { date: "Nov 10", value: 84 },
  { date: "Nov 15", value: 93 },
  { date: "Nov 20", value: 86 },
  { date: "Nov 25", value: 90 },
  { date: "Nov 30", value: 89 },
  { date: "Dec 5",  value: 94 },
  { date: "Dec 10", value: 87 },
  { date: "Dec 15", value: 95 },
  { date: "Dec 20", value: 88 },
  { date: "Dec 25", value: 91 },
  { date: "Dec 31", value: 93 },
];

export default function BrandVisibilityCard() {
  return (
    <div className="bg-[#1a1a1a] rounded-lg pt-5 px-5 pb-0 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white text-[18px] font-semibold">Brand Visibility</p>
          <p className="text-white/40 text-base">How often Arena appears in AI answers</p>
        </div>
        <ModelsDropdown />
      </div>

      <div>
        <p className="text-white/50 text-xs mb-1">Visibility Score</p>
        <div className="flex items-end gap-3">
          <span className="text-white text-4xl font-bold">93.1%</span>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[#07D5A5] text-xs bg-[#07D5A5]/10 px-2 py-0.5 rounded-full">
              +4.5%
            </span>
            <span className="text-white/40 text-xs">vs last month</span>
          </div>
        </div>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#07D5A5" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#07D5A5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" hide />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{ background: "#222", border: "none", borderRadius: 6 }}
              labelStyle={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}
              itemStyle={{ color: "#07D5A5", fontSize: 18 }}
              formatter={(value) => [`${value}%`]}
            />
            <ReferenceLine y={25} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <ReferenceLine y={50} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <ReferenceLine y={75} stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#ffffff"
              strokeWidth={1}
              fill="url(#greenGradient)"
              dot={(props: { cx?: number; cy?: number; payload?: { date: string } }) => {
                const { cx = 0, cy = 0, payload } = props;
                if (!payload || !monthlyDates.has(payload.date)) return <g key={`${cx}-${cy}`} />;
                return <rect key={`${cx}-${cy}`} x={cx - 5} y={cy - 5} width={10} height={10} fill="#07D5A5" />;
              }}
              activeDot={(props: { cx?: number; cy?: number; payload?: { date: string } }) => {
                const { cx = 0, cy = 0, payload } = props;
                if (!payload || !monthlyDates.has(payload.date)) return <g key={`active-${cx}-${cy}`} />;
                return <rect key={`active-${cx}-${cy}`} x={cx - 5.5} y={cy - 5.5} width={11} height={11} fill="#07D5A5" />;
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
