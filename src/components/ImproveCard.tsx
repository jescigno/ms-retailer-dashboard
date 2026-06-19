export default function ImproveCard() {
  const steps = [
    "Conduct interviews with CFOs to identify key challenges in accounts payable.",
    "Publish white-papers, webinars, and blog posts tailored to CFOs on topics like cost optimization.",
    "Promote content through LinkedIn and CFO-specific forums.",
  ];

  return (
    <div className="bg-[#1a1a1a] border border-white/10 rounded-lg p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-white text-sm font-semibold">Improve</p>
          <p className="text-white/40 text-xs mt-0.5">How often Arena appears in AI answers</p>
        </div>
        <button className="flex items-center gap-1 text-xs text-white/50 border border-white/10 rounded px-2 py-1 hover:border-white/30 transition-colors">
          Models <span className="text-[10px]">▾</span>
        </button>
      </div>

      {/* Impact indicator */}
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-4 h-1.5 bg-[#4ade80] rounded-sm" />
          ))}
          <div className="w-4 h-1.5 bg-white/20 rounded-sm" />
        </div>
        <span className="text-white/40 text-xs">High impact, low effort</span>
      </div>

      {/* Recommendation */}
      <div>
        <p className="text-white/40 text-xs mb-2">01</p>
        <p className="text-white text-sm font-medium leading-snug mb-2">
          Strengthen partnerships with retail-focused review platforms
        </p>
        <p className="text-white/40 text-xs leading-relaxed mb-3">
          Platforms like FitSmallBusiness is highly cited, indicating their influence in retail decision-making.
          Arena should optimize its presence on these platforms to drive growth and conversion.
        </p>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded px-2.5 py-1.5 w-fit">
          <span className="text-[#4ade80] text-xs">🔗</span>
          <span className="text-white/60 text-xs">fitsmallbusiness.com</span>
        </div>
      </div>

      {/* Steps */}
      <div>
        <p className="text-white/40 text-xs mb-2">02 Steps</p>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <label key={i} className="flex items-start gap-2.5 cursor-pointer group">
              <div className="w-3.5 h-3.5 mt-0.5 shrink-0 border border-white/20 rounded-sm group-hover:border-[#4ade80]/50 transition-colors" />
              <span className="text-white/50 text-xs leading-relaxed">{step}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
