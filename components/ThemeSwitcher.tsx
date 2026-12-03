"use client";

import { useEffect, useState } from "react";
import { Palette, Check, X } from "lucide-react";

type ThemeKey = "ci" | "gold" | "rose" | "blue";

const THEMES: {
  key: ThemeKey;
  nameTh: string;
  nameEn: string;
  swatches: string[];
}[] = [
  { key: "ci", nameTh: "น้ำตาล CI", nameEn: "Le Gloss CI", swatches: ["#FBF6F3", "#774C2A", "#A30015"] },
  { key: "gold", nameTh: "ทองคลาสสิก", nameEn: "Signature Gold", swatches: ["#FDF8F0", "#C08B3E", "#6E4A24"] },
  { key: "rose", nameTh: "โรสโกลด์", nameEn: "Rose Champagne", swatches: ["#FDF6F1", "#C89A72", "#7C5638"] },
  { key: "blue", nameTh: "บลูเพิร์ล", nameEn: "Azure Pearl", swatches: ["#F3F7FA", "#BE9A54", "#4A87AB"] },
];

const STORAGE_KEY = "legloss-theme";

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeKey>("ci");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeKey | null;
      if (saved && THEMES.some((t) => t.key === saved)) {
        setTheme(saved);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const applyTheme = (key: ThemeKey) => {
    setTheme(key);
    document.documentElement.setAttribute("data-theme", key);
    try {
      localStorage.setItem(STORAGE_KEY, key);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {/* Panel */}
      {open && (
        <div
          className="w-[248px] rounded-2xl border border-[var(--border-light)] bg-[var(--warm-white)] shadow-2xl overflow-hidden animate-fade-up"
          style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-light)]">
            <span
              className="text-[0.72rem] font-medium tracking-[0.2em] uppercase text-[var(--gold-dark)]"
              style={{ fontFamily: "var(--font-logo)" }}
            >
              เลือกธีม · Theme
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="ปิด"
              className="text-[var(--brown-light)] hover:text-[var(--gold)] transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
          <div className="p-2">
            {THEMES.map((t) => {
              const active = theme === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => applyTheme(t.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                    active ? "bg-[var(--cream)]" : "hover:bg-[var(--cream)]"
                  }`}
                >
                  {/* Swatches */}
                  <span className="flex -space-x-1.5 flex-shrink-0">
                    {t.swatches.map((c, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border border-white shadow-sm"
                        style={{ background: c }}
                      />
                    ))}
                  </span>
                  <span className="flex flex-col items-start leading-tight flex-1 min-w-0">
                    <span className="text-[0.86rem] font-medium text-[var(--black)]">{t.nameTh}</span>
                    <span
                      className="text-[0.6rem] tracking-[0.18em] uppercase text-[var(--brown-light)]"
                      style={{ fontFamily: "var(--font-logo)" }}
                    >
                      {t.nameEn}
                    </span>
                  </span>
                  {active && <Check className="w-4 h-4 text-[var(--gold)] flex-shrink-0" strokeWidth={2.4} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="เปลี่ยนธีมสี"
        className="w-13 h-13 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
        style={{
          width: "3.25rem",
          height: "3.25rem",
          background: "linear-gradient(135deg, var(--gold), var(--gold-dark))",
          boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
        }}
      >
        <Palette className="w-6 h-6" strokeWidth={1.9} />
      </button>
    </div>
  );
}
