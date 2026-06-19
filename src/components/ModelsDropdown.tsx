"use client";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

const options = ["ChatGPT", "Anthropic", "Perplexity", "Google AI", "Others"];

export default function ModelsDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (btnRef.current && !btnRef.current.closest("[data-dropdown]")?.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleOpen() {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.bottom + window.scrollY + 4,
        right: window.innerWidth - rect.right,
      });
    }
    setOpen((o) => !o);
  }

  function toggle(opt: string) {
    setSelected((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  }

  const label =
    selected.length === 0 ? "Models" :
    selected.length === 1 ? selected[0] :
    `${selected.length} models`;

  return (
    <div data-dropdown>
      <button
        ref={btnRef}
        onClick={handleOpen}
        className="flex items-center gap-1 text-xs text-white rounded px-2 py-1 transition-colors bg-[#1F1F1F]"
      >
        {label} <Image src="/Icons/Arrow-Down.svg" alt="" width={10} height={10} className="invert" />
      </button>

      {open && createPortal(
        <div
          data-dropdown
          style={{ position: "absolute", top: menuPos.top, right: menuPos.right }}
          className="w-40 bg-[#1F1F1F] rounded-lg py-1 z-[9999] shadow-xl"
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => toggle(opt)}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-white/70 hover:bg-white/5 hover:text-white transition-colors text-left"
            >
              <span
                className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center shrink-0 transition-colors ${
                  selected.includes(opt)
                    ? "bg-[#07D5A5] border-[#07D5A5]"
                    : "border-white/20"
                }`}
              >
                {selected.includes(opt) && (
                  <svg viewBox="0 0 10 8" className="w-2.5 h-2.5" fill="none">
                    <path d="M1 4l3 3 5-6" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              {opt}
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}
