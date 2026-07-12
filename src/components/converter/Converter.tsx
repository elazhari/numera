"use client";

import React, { useRef, useState, useCallback } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useConvertStore } from "@/store/convert-store";
import { CATEGORIES, getUnits, type CategoryKey } from "@/lib/conversions";

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [
  CategoryKey,
  (typeof CATEGORIES)[CategoryKey],
][];

// ─── Sous-composants ────────────────────────────────────────

function UnitSelect({
  value,
  units,
  onChange,
}: {
  value: string;
  units: string[];
  onChange: (unit: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full appearance-none rounded-[12px] border border-[#333] bg-[#0A0A0A] px-4 py-3 text-sm font-medium text-white focus:border-[#C9A84C] focus:outline-none transition-colors cursor-pointer"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Cpath d='M5 7L1 3h8z' fill='%23C9A84C'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 12px center",
        paddingRight: "2rem",
      }}
    >
      {units.map((u) => (
        <option key={u} value={u} className="bg-[#0A0A0A] text-white">
          {u}
        </option>
      ))}
    </select>
  );
}

function CategoryPill({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
        active
          ? "bg-[#C9A84C]/15 text-[#C9A84C] ring-1 ring-[#C9A84C]/30"
          : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
      }`}
    >
      <span className="text-sm">{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

// ─── Composant principal ────────────────────────────────────

export const Converter: React.FC = () => {
  const category = useConvertStore((s) => s.category);
  const fromUnit = useConvertStore((s) => s.fromUnit);
  const toUnit = useConvertStore((s) => s.toUnit);
  const inputValue = useConvertStore((s) => s.inputValue);
  const result = useConvertStore((s) => s.result);
  const setCategory = useConvertStore((s) => s.setCategory);
  const setFromUnit = useConvertStore((s) => s.setFromUnit);
  const setToUnit = useConvertStore((s) => s.setToUnit);
  const setInputValue = useConvertStore((s) => s.setInputValue);
  const swapUnits = useConvertStore((s) => s.swapUnits);

  const units = getUnits(category);
  const catIndex = CATEGORY_ENTRIES.findIndex(([k]) => k === category);

  // ── Swipe ──
  const touchStartRef = useRef<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const navigateTo = useCallback(
    (dir: 1 | -1) => {
      const next = (catIndex + dir + CATEGORY_ENTRIES.length) % CATEGORY_ENTRIES.length;
      setCategory(CATEGORY_ENTRIES[next][0]);
    },
    [catIndex, setCategory],
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    setSwipeOffset(e.touches[0].clientX - touchStartRef.current);
  };

  const handleTouchEnd = () => {
    if (Math.abs(swipeOffset) > 60) {
      navigateTo(swipeOffset > 0 ? -1 : 1);
    }
    setSwipeOffset(0);
    touchStartRef.current = null;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setInputValue(val);
    else if (e.target.value === "" || e.target.value === "-") setInputValue(0);
  };

  // ── Formatage ──
  const formattedResult: string =
    result !== null && result !== undefined
      ? Number.isInteger(result)
        ? result.toLocaleString("fr-FR")
        : Math.abs(result) < 0.000001
          ? result.toExponential(6)
          : Math.abs(result) < 0.01
            ? result.toFixed(8)
            : result.toLocaleString("fr-FR", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 6,
              })
      : "—";

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Carte principale */}
      <div className="overflow-hidden rounded-[24px] border border-[#333] bg-[#1A1A1A]"
        style={{
          boxShadow:
            "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* ── Header swipe ── */}
        <div
          className="relative flex items-center justify-between px-5 pt-4 pb-2 select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={() => navigateTo(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 transition"
            aria-label="Catégorie précédente"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            className="flex items-center gap-2 transition-transform duration-150"
            style={{ transform: `translateX(${swipeOffset}px)` }}
          >
            <span className="text-xl">{CATEGORIES[category].icon}</span>
            <span className="text-sm font-semibold text-gray-300">
              {CATEGORIES[category].label}
            </span>
          </div>

          <button
            onClick={() => navigateTo(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-gray-500 hover:text-white hover:bg-white/10 transition"
            aria-label="Catégorie suivante"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* ── Pills catégories ── */}
        <div className="px-5 pb-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORY_ENTRIES.map(([key, cat]) => (
              <CategoryPill
                key={key}
                icon={cat.icon}
                label={cat.label}
                active={key === category}
                onClick={() => setCategory(key)}
              />
            ))}
          </div>
        </div>

        {/* ── Input ── */}
        <div className="px-5 pb-4">
          <label className="block mb-1.5 text-[11px] uppercase tracking-widest text-gray-500 font-medium">
            Valeur
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={inputValue}
            onChange={handleInputChange}
            className="w-full rounded-[12px] border border-[#333] bg-[#0A0A0A] px-4 py-3.5 text-right text-3xl font-light tracking-tight text-white placeholder:text-gray-700 focus:border-[#C9A84C]/50 focus:outline-none transition-colors"
            placeholder="0"
          />
        </div>

        {/* ── Sélecteurs + swap ── */}
        <div className="flex items-center gap-2 px-5 pb-5">
          <div className="flex-1">
            <label className="block mb-1 text-[11px] uppercase tracking-widest text-gray-500 font-medium">
              De
            </label>
            <UnitSelect value={fromUnit} units={units} onChange={setFromUnit} />
          </div>

          <button
            onClick={swapUnits}
            className="mt-5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#333] bg-white/5 text-gray-400 hover:text-[#C9A84C] hover:border-[#C9A84C]/30 hover:bg-[#C9A84C]/10 active:scale-90 transition-all"
            aria-label="Inverser les unités"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <div className="flex-1">
            <label className="block mb-1 text-[11px] uppercase tracking-widest text-gray-500 font-medium">
              Vers
            </label>
            <UnitSelect value={toUnit} units={units} onChange={setToUnit} />
          </div>
        </div>

        {/* ── Résultat ── */}
        <div
          className="mx-5 mb-5 rounded-[16px] px-5 py-5 text-center border border-[#C9A84C]/15"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,168,76,0.06) 0%, rgba(201,168,76,0.01) 100%)",
          }}
        >
          <p className="mb-1 text-[11px] uppercase tracking-widest text-[#C9A84C]/50 font-medium">
            Résultat
          </p>
          <p
            className="text-4xl font-light tracking-tight text-[#C9A84C] break-all"
            style={{ textShadow: "0 0 40px rgba(201,168,76,0.15)" }}
          >
            {formattedResult}
          </p>
          <p className="mt-1.5 text-xs text-gray-500">{toUnit}</p>
        </div>
      </div>
    </div>
  );
};
