"use client";

import React from "react";
import { useCalcStore } from "@/store/calc-store";

interface CalculatorButton {
  label: string;
  value: string;
  colSpan?: number;
  variant?: "default" | "operator" | "special" | "equals";
}

const BUTTONS: CalculatorButton[][] = [
  [
    { label: "AC", value: "AC", variant: "special" },
    { label: "±", value: "±", variant: "special" },
    { label: "%", value: "%", variant: "special" },
    { label: "÷", value: "÷", variant: "operator" },
  ],
  [
    { label: "7", value: "7" },
    { label: "8", value: "8" },
    { label: "9", value: "9" },
    { label: "×", value: "×", variant: "operator" },
  ],
  [
    { label: "4", value: "4" },
    { label: "5", value: "5" },
    { label: "6", value: "6" },
    { label: "−", value: "-", variant: "operator" },
  ],
  [
    { label: "1", value: "1" },
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "+", value: "+", variant: "operator" },
  ],
  [
    { label: "(", value: "(", variant: "special" },
    { label: "0", value: "0" },
    { label: ".", value: "." },
    { label: ")", value: ")", variant: "special" },
  ],
  [
    { label: "⌫", value: "backspace", variant: "special" },
    { label: "=", value: "=", colSpan: 3, variant: "equals" },
  ],
];

const variantStyles: Record<string, string> = [
  "bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 active:bg-white/15 border border-white/5",
  "bg-white/5 backdrop-blur-sm text-[#C9A84C] hover:bg-white/10 active:bg-white/15 border border-white/5",
  "bg-white/5 backdrop-blur-sm text-gray-300 hover:bg-white/10 active:bg-white/15 border border-white/5",
  "bg-[#C9A84C] text-[#0A0A0A] font-bold hover:bg-[#D4B55C] active:bg-[#BA9A3E] border border-[#C9A84C]",
].reduce<Record<string, string>>((acc, val, i) => {
  acc[["default", "operator", "special", "equals"][i]] = val;
  return acc;
}, {});

// Style rouge pour AC
const acStyle =
  "bg-red-600/20 backdrop-blur-sm text-red-400 hover:bg-red-600/30 active:bg-red-600/40 border border-red-600/30";

export const Calculator: React.FC = () => {
  const display = useCalcStore((s) => s.display);
  const expression = useCalcStore((s) => s.expression);
  const append = useCalcStore((s) => s.append);
  const calculate = useCalcStore((s) => s.calculate);
  const backspace = useCalcStore((s) => s.backspace);
  const clear = useCalcStore((s) => s.clear);

  const handleClick = (btn: CalculatorButton) => {
    if (btn.value === "=") {
      calculate();
    } else if (btn.value === "backspace") {
      backspace();
    } else if (btn.value === "AC") {
      clear();
    } else {
      append(btn.value);
    }
  };

  const colSpanClasses: Record<number, string> = {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-[#1A1A1A] rounded-[16px] border border-[#333] overflow-hidden">
      {/* Affichage */}
      <div className="px-6 pt-10 pb-4 text-right min-h-[120px] flex flex-col justify-end">
        <div className="text-gray-500 text-lg h-6 overflow-hidden select-none">
          {expression}
        </div>
        <div className="text-white text-5xl font-light tracking-tight mt-2 break-all select-none">
          {display}
        </div>
      </div>

      {/* Grille de boutons */}
      <div className="p-3 grid grid-cols-4 gap-2">
        {BUTTONS.flat().map((btn, i) => {
          const isAC = btn.value === "AC";
          const style = isAC ? acStyle : variantStyles[btn.variant ?? "default"];
          const span = colSpanClasses[btn.colSpan ?? 1] ?? "col-span-1";

          return (
            <button
              key={`${btn.value}-${i}`}
              type="button"
              onClick={() => handleClick(btn)}
              className={[
                span,
                "min-h-14 rounded-[16px] text-xl font-medium",
                "transition-all duration-150",
                "active:scale-95",
                "focus:outline-none focus:ring-2 focus:ring-white/20",
                style,
              ].join(" ")}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
