import { createStore, useStore } from "zustand";

export interface HistoryEntry {
  expression: string;
  result: string;
}

interface CalcState {
  display: string;
  expression: string;
  history: HistoryEntry[];
  append: (char: string) => void;
  clear: () => void;
  calculate: () => void;
  backspace: () => void;
  clearHistory: () => void;
  replayFromHistory: (entry: HistoryEntry) => void;
  setDisplay: (value: string) => void;
}

const SANITIZE_REGEX = /^[0-9+\-*/().%\s]+$/;

function sanitizedEval(expr: string): string {
  const cleaned = expr.replace(/\s+/g, "");
  if (!SANITIZE_REGEX.test(cleaned)) {
    return "Error";
  }
  try {
    // biome-ignore lint/security/noGlobalEval: input is sanitized against non-math characters
    const result = eval(cleaned);
    if (typeof result !== "number" || !isFinite(result)) {
      return "Error";
    }
    // Round to avoid floating-point noise
    return String(Math.round(result * 1e10) / 1e10);
  } catch {
    return "Error";
  }
}

export const calcStore = createStore<CalcState>((set) => ({
  display: "0",
  expression: "",
  history: [],

  append: (char: string) =>
    set((state) => {
      let newDisplay: string;
      let newExpression: string;

      if (char === "AC") {
        return { display: "0", expression: "" };
      }

      if (char === "C") {
        return { display: "0", expression: "" };
      }

      // Handle special operators for display
      if (char === "±") {
        if (state.display === "0" || state.display === "Error") return state;
        if (state.display.startsWith("-")) {
          newDisplay = state.display.slice(1);
        } else {
          newDisplay = "-" + state.display;
        }
        newExpression = newDisplay;
        return { display: newDisplay, expression: newExpression };
      }

      if (char === "%") {
        const current = parseFloat(state.display);
        if (isNaN(current)) return state;
        newDisplay = String(current / 100);
        newExpression = newDisplay;
        return { display: newDisplay, expression: newExpression };
      }

      // Operator handling
      const operators = ["+", "-", "×", "÷"];
      if (operators.includes(char)) {
        const opMap: Record<string, string> = { "×": "*", "÷": "/" };
        const actualOp = opMap[char] ?? char;
        newExpression = state.expression + state.display + actualOp;
        return { display: "0", expression: newExpression };
      }

      if (char === "(" || char === ")") {
        newExpression = state.expression + state.display + char;
        return { display: "0", expression: newExpression };
      }

      if (char === ".") {
        if (state.display.includes(".")) return state;
        newDisplay = state.display + ".";
        return { display: newDisplay, expression: state.expression };
      }

      // Digits
      if (/^[0-9]$/.test(char)) {
        if (state.display === "0" || state.display === "Error") {
          newDisplay = char;
        } else {
          newDisplay = state.display + char;
        }
        return { display: newDisplay, expression: state.expression };
      }

      return state;
    }),

  clear: () => set({ display: "0", expression: "" }),

  calculate: () =>
    set((state) => {
      const fullExpression = state.expression + state.display;
      if (!fullExpression) return state;

      const result = sanitizedEval(fullExpression);

      const newEntry: HistoryEntry = {
        expression: fullExpression.replace(/\*/g, "×").replace(/\//g, "÷"),
        result,
      };

      const newHistory = [newEntry, ...state.history].slice(0, 20);

      return {
        display: result,
        expression: "",
        history: newHistory,
      };
    }),

  backspace: () =>
    set((state) => {
      if (state.expression && state.display === "0") {
        // Remove last operator/paren from expression
        const newExpr = state.expression.slice(0, -1);
        return { expression: newExpr, display: "0" };
      }
      if (state.display.length === 1) {
        return { display: "0" };
      }
      return { display: state.display.slice(0, -1) };
    }),

  clearHistory: () => set({ history: [] }),

  replayFromHistory: (entry: HistoryEntry) =>
    set({
      display: entry.result,
      expression: "",
    }),

  setDisplay: (value: string) =>
    set({
      display: value,
      expression: "",
    }),
}));

export const useCalcStore = <T,>(selector: (state: CalcState) => T): T =>
  useStore(calcStore, selector);
