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

const personas = [
  { label: "Athlete", score: "89.2%", change: "+5%", color: "#4ade80" },
  { label: "Outdoorsy", score: "75.6%", change: "+2%", color: "#60a5fa" },
  { label: "Beginner", score: "65.7%", change: "+3%", color: "#a3e635" },
  { label: "Loyalist", score: "57.2%", change: "-6%", color: "#facc15" },
  { label: "Explorer", score: "52.5%", change: "+7%", color: "#f97316" },
];

const data = [
  { d: "Oct 31", a: 70, o: 60, b: 50, l: 45, e: 35 },
  { d: "Nov 5",  a: 65, o: 55, b: 55, l: 30, e: 45 },
  { d: "Nov 10", a: 75, o: 50, b: 48, l: 50, e: 40 },
  { d: "Nov 15", a: 60, o: 65, b: 42, l: 40, e: 55 },
  { d: "Nov 20", a: 72, o: 58, b: 60, l: 35, e: 48 },
  { d: "Nov 25", a: 80, o: 62, b: 55, l: 55, e: 42 },
  { d: "Nov 30", a: 78, o: 70, b: 58, l: 48, e: 58 },
  { d: "Dec 5",  a: 85, o: 65, b: 62, l: 52, e: 50 },
  { d: "Dec 10", a: 82, o: 72, b: 65, l: 45, e: 55 },
  { d: "Dec 15", a: 88, o: 68, b: 60, l: 58, e: 48 },
  { d: "Dec 20", a: 84, o: 74, b: 66, l: 50, e: 52 },
  { d: "Dec 31", a: 89, o: 76, b: 66, l: 57, e: 53 },
];

export default function ShopperPersonasCard() {
  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white text-sm font-semibold">Shopper Personas</p>
          <p className="text-white/40 text-xs mt-0.5">Who is searching</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-white/50 border border-white/10 rounded px-2 py-1 hover:border-white/30 transition-colors">
          Models <span className="text-[10px]">▾</span>
        </button>
      </div>

      <div>
        <p className="text-white/50 text-xs mb-3">Visibility Score by Persona</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-4">
          {personas.map((p) => (
            <div key={p.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-0.5 rounded-full" style={{ background: p.color }} />
              <span className="text-white/60 text-xs">{p.label}</span>
              <span className="text-white text-xs font-semibold">{p.score}</span>
              <span
                className="text-xs font-medium"
                style={{ color: p.change.startsWith("+") ? "#4ade80" : "#f87171" }}
              >
                {p.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
            <XAxis dataKey="d" tick={false} axisLine={false} tickLine={false} />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
              tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{ background: "#222", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, fontSize: 11 }}
              labelStyle={{ color: "rgba(255,255,255,0.5)" }}
            />
            {[20, 40, 60, 80].map((v) => (
              <ReferenceLine key={v} y={v} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            ))}
            <Line type="monotone" dataKey="a" stroke="#4ade80" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="o" stroke="#60a5fa" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="b" stroke="#a3e635" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="l" stroke="#facc15" strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="e" stroke="#f97316" strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
