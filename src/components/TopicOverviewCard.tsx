import ModelsDropdown from "./ModelsDropdown";

const topics = [
  { rank: 1, label: "Running", score: 96 },
  { rank: 2, label: "Camping", score: 88 },
  { rank: 3, label: "Outdoor", score: 82 },
  { rank: 4, label: "Athletic", score: 78 },
  { rank: 5, label: "Casual", score: 73 },
];

export default function TopicOverviewCard() {
  return (
    <div className="bg-[#1a1a1a] rounded-lg pt-5 px-5 pb-0 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white text-[18px] font-semibold">Topic Overview</p>
          <p className="text-white/40 text-base">What users are asking by keyword and theme</p>
        </div>
        <ModelsDropdown />
      </div>

      <div className="flex gap-4 items-center flex-1">
        {/* Venn diagram */}
        <div className="relative w-52 h-44 shrink-0">
          <svg viewBox="0 0 200 180" className="w-full h-full">
            {/* Running circle - top center */}
            <circle cx="100" cy="72" r="58" fill="none" stroke="#07D5A5" strokeWidth="1.5" opacity="0.6" />
            {/* Camping circle - bottom left */}
            <circle cx="72" cy="120" r="58" fill="none" stroke="#07D5A5" strokeWidth="1.5" opacity="0.6" />
            {/* Outdoor circle - bottom right */}
            <circle cx="128" cy="120" r="58" fill="none" stroke="#07D5A5" strokeWidth="1.5" opacity="0.6" />

            {/* Labels */}
            <text x="100" y="48" textAnchor="middle" fill="white" fontSize="11" fontWeight="500">Running</text>
            <text x="52" y="148" textAnchor="middle" fill="white" fontSize="11" fontWeight="500">Camping</text>
            <text x="148" y="148" textAnchor="middle" fill="white" fontSize="11" fontWeight="500">Outdoor</text>
          </svg>
        </div>

        {/* Rankings */}
        <div className="flex-1 space-y-2.5">
          {topics.map((t) => (
            <div key={t.rank} className="flex items-center gap-3">
              <span className="text-white/30 text-xs w-4">{t.rank}</span>
              <span className="text-white/80 text-xs flex-1">{t.label}</span>
              <span className="text-white text-xs font-semibold">{t.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
