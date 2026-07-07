"use client";
import { useState } from "react";
import Image from "next/image";

const navItems = [
  { label: "Overview", icon: "/LeftNav/Icon=Overview.svg" },
  { label: "Product Catalog", icon: "/LeftNav/Icon=Product Catalog.svg" },
  { label: "Brand Voice & Content", icon: "/LeftNav/Icon=Brand Voice.svg" },
  { label: "Audience & Intent", icon: "/LeftNav/Icon=Audience.svg" },
  { label: "Campaigns & Spend", icon: "/LeftNav/Icon=Campaigns.svg" },
  { label: "Attribution Dashboard", icon: "/LeftNav/Icon=Attribution.svg" },
  { label: "Reporting & Exports", icon: "/LeftNav/Icon=Reporting.svg" },
  { label: "Support", icon: "/LeftNav/Icon=Help.svg" },
  { label: "Settings & Integrations", icon: "/LeftNav/Icon=Settings.svg" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Overview");

  return (
    <aside className="fixed inset-y-0 left-0 w-52 bg-[#111111] border-r border-white/10 flex flex-col z-20">
      {/* Logo */}
      <div className="px-4 py-4 flex items-center">
        <Image src="/Icons/MS-Logo.svg" alt="Main Street logo" width={120} height={32} priority style={{ height: "auto" }} />
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setActive(item.label)}
            className={`w-full flex items-center text-xs transition-colors text-left px-2 py-1 ${item.label === "Support" ? "mt-2 border-t border-white/10 pt-3" : ""} ${
              active === item.label ? "text-white" : "text-white/50 hover:text-white/80"
            }`}
          >
            <span className={`flex items-center gap-3 w-full px-[4px] py-2 rounded-md transition-colors ${
              active === item.label ? "bg-white/10" : "hover:bg-white/5"
            }`}>
              <Image
                src={item.icon}
                alt=""
                width={16}
                height={16}
                className="shrink-0 invert"
                style={{ opacity: active === item.label ? 1 : 0.4 }}
              />
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Arena branding */}
      <div className="px-4 py-5 border-t border-white/10">
        <Image src="/Icons/Arena-Logo.svg" alt="Arena logo" width={80} height={24} style={{ height: "auto" }} />
      </div>
    </aside>
  );
}
