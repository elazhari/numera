"use client";

import React from "react";
import { useCalcStore } from "@/store/calc-store";

export const History: React.FC = () => {
  const history = useCalcStore((s) => s.history);
  const clearHistory = useCalcStore((s) => s.clearHistory);
  const replayFromHistory = useCalcStore((s) => s.replayFromHistory);

  if (history.length === 0) {
    return (
      <div className="w-full max-w-sm mx-auto mt-4">
        <div className="bg-[#1A1A1A] rounded-[16px] border border-[#333] p-4 text-center text-gray-500 text-sm">
          Aucun historique
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm mx-auto mt-4">
      <div className="flex items-center justify-between mb-2 px-1">
        <h3 className="text-gray-400 text-sm font-medium">Historique</h3>
        <button
          type="button"
          onClick={clearHistory}
          className="text-xs text-red-400 hover:text-red-300 transition-colors duration-150"
        >
          Effacer tout
        </button>
      </div>
      <div className="bg-[#1A1A1A] rounded-[16px] border border-[#333] overflow-hidden divide-y divide-[#333]">
        {history.map((entry, i) => (
          <button
            key={i}
            type="button"
            onClick={() => replayFromHistory(entry)}
            className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors duration-150 active:bg-white/10"
          >
            <div className="text-gray-500 text-xs truncate">
              {entry.expression}
            </div>
            <div className="text-white text-lg font-medium">
              = {entry.result}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
