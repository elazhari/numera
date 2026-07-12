"use client";

import React, { useState } from "react";
import { useCalcStore } from "@/store/calc-store";

type Mode = "standard" | "scientific";

interface SciButton {
  label: string;
  action: string;
  colSpan?: number;
}

const SCIENTIFIC_BUTTONS: SciButton[][] = [
  [
    { label: "sin", action: "sin" },
    { label: "cos", action: "cos" },
    { label: "tan", action: "tan" },
    { label: "log", action: "log" },
  ],
  [
    { label: "ln", action: "ln" },
    { label: "√", action: "sqrt" },
    { label: "π", action: "pi" },
    { label: "e", action: "e" },
  ],
  [
    { label: "x²", action: "square" },
    { label: "xʸ", action: "pow" },
    { label: "(", action: "(" },
    { label: ")", action: ")" },
  ],
];

function evaluateScientific(action: string, currentDisplay: string): string | null {
  const val = parseFloat(currentDisplay);
  if (isNaN(val) && !["pi", "e"].includes(action)) return null;

  switch (action) {
    case "sin":
      return String(Math.round(Math.sin((val * Math.PI) / 180) * 1e10) / 1e10);
    case "cos":
      return String(Math.round(Math.cos((val * Math.PI) / 180) * 1e10) / 1e10);
    case "tan":
      return String(Math.round(Math.tan((val * Math.PI) / 180) * 1e10) / 1e10);
    case "log":
      if (val <= 0) return "Error";
      return String(Math.round(Math.log10(val) * 1e10) / 1e10);
    case "ln":
      if (val <= 0) return "Error";
      return String(Math.round(Math.log(val) * 1e10) / 1e10);
    case "sqrt":
      if (val < 0) return "Error";
      return String(Math.round(Math.sqrt(val) * 1e10) / 1e10);
    case "pi":
      return String(Math.PI);
    case "e":
      return String(Math.E);
    case "square":
      return String(Math.round(val * val * 1e10) / 1e10);
    case "pow":
      return null;
    default:
      return null;
  }
}

export const Scientific: React.FC = () => {
  const [mode, setMode] = useState<Mode>("standard");
  const display = useCalcStore((s) => s.display);
  const append = useCalcStore((s) => s.append);
  const setDisplay = useCalcStore((s) => s.setDisplay);

  const handleSciAction = (action: string) => {
    if (action === "(" || action === ")") {
      append(action);
      return;
    }

    if (action === "pow") {
      append("**");
      return;
    }

    const result = evaluateScientific(action, display);
    if (result !== null) {
      setDisplay(result);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto mt-4">
      {/* Onglets */}
      <div className="flex bg-[#1A1A1A] rounded-[16px] border border-[#333] p-1 mb-3">
        <button
          type="button"
          onClick={() => setMode("standard")}
          className={[
            "flex-1 py-2 rounded-[12px] text-sm font-medium transition-all duration-150",
            mode === "standard"
              ? "bg-white/10 text-white border-b-2 border-[#C9A84C]"
              : "text-gray-400 hover:text-white",
          ].join(" ")}
        >
          Standard
        </button>
        <button
          type="button"
          onClick={() => setMode("scientific")}
          className={[
            "flex-1 py-2 rounded-[12px] text-sm font-medium transition-all duration-150",
            mode === "scientific"
              ? "bg-white/10 text-white border-b-2 border-[#C9A84C]"
              : "text-gray-400 hover:text-white",
          ].join(" ")}
        >
          Scientifique
        </button>
      </div>

      {/* Panneau scientifique */}
      {mode === "scientific" && (
        <div className="bg-[#1A1A1A] rounded-[16px] border border-[#333] p-3 mb-3">
          <div className="grid grid-cols-4 gap-2">
            {SCIENTIFIC_BUTTONS.flat().map((btn, i) => (
              <button
                key={`${btn.action}-${i}`}
                type="button"
                onClick={() => handleSciAction(btn.action)}
                className={[
                  "min-h-12 rounded-[16px] text-sm font-medium",
                  "bg-white/5 backdrop-blur-sm text-gray-300 border border-white/5",
                  "hover:bg-white/10 active:bg-white/15",
                  "transition-all duration-150 active:scale-95",
                  "focus:outline-none focus:ring-2 focus:ring-white/20",
                  btn.colSpan ? `col-span-${btn.colSpan}` : "",
                ].join(" ")}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
