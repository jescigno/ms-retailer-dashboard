"use client";
import { useState } from "react";
import Image from "next/image";

const navItems = [
  { label: "Overview", icon: "⊞" },
  { label: "Product Catalog", icon: "⊡" },
  { label: "Brand Voice & Content", icon: "◈" },
  { label: "Audience & Intent", icon: "◎" },
  { label: "Campaigns & Spend", icon: "◇" },
  { label: "Attribution Dashboard", icon: "◈" },
  { label: "Reporting & Exports", icon: "⊟" },
  { label: "Support", icon: "◉" },
  { label: "Settings & Integrations", icon: "⚙" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Overview");

  return (
    <aside className="fixed inset-y-0 left-0 w-52 bg-[#111111] border-r border-white/10 flex flex-col z-20">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/10 flex items-center">
        <Image src="/MS-Logo.svg" alt="Main Street logo" width={120} height={32} priority />
      </div>

      <nav className="flex-1 py-3 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActive(item.label)}
            className={`w-full flex items-center gap-3 px-4 py-2 text-xs transition-colors text-left ${
              active === item.label
                ? "bg-white/10 text-white"
                : "text-white/50 hover:text-white/80 hover:bg-white/5"
            }`}
          >
            <span className="text-[#4ade80] text-sm w-4 shrink-0">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Arena branding */}
      <div className="px-4 py-5 border-t border-white/10">
        <Image src="/Arena-Logo.svg" alt="Arena logo" width={80} height={24} />
      </div>
    </aside>
  );
}
