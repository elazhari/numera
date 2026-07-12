// ============================================================
// convert-store.ts — Zustand store du convertisseur
// ============================================================
import { createStore, useStore } from 'zustand';
import { CATEGORIES, convert, getUnits, type CategoryKey } from '@/lib/conversions';

export interface ConvertState {
  category: CategoryKey;
  fromUnit: string;
  toUnit: string;
  inputValue: number;
  result: number | null;
}

export interface ConvertActions {
  setCategory: (category: CategoryKey) => void;
  setFromUnit: (unit: string) => void;
  setToUnit: (unit: string) => void;
  setInputValue: (value: number) => void;
  swapUnits: () => void;
  runConversion: () => void;
}

type ConvertStore = ConvertState & ConvertActions;

function defaultUnits(category: CategoryKey): { from: string; to: string } {
  const units = getUnits(category);
  return {
    from: units[0] ?? '',
    to: units[1] ?? units[0] ?? '',
  };
}

export const convertStore = createStore<ConvertStore>((set, get) => {
  const defaultCat: CategoryKey = 'currency';
  const { from, to } = defaultUnits(defaultCat);

  return {
    category: defaultCat,
    fromUnit: from,
    toUnit: to,
    inputValue: 1,
    result: (() => {
      const r = convert(defaultCat, from, to, 1);
      return r;
    })(),

    setCategory: (category: CategoryKey) => {
      const { from, to } = defaultUnits(category);
      const inputValue = get().inputValue;
      const r = convert(category, from, to, inputValue);
      set({ category, fromUnit: from, toUnit: to, result: r });
    },

    setFromUnit: (unit: string) => {
      const { category, toUnit, inputValue } = get();
      const r = convert(category, unit, toUnit, inputValue);
      set({ fromUnit: unit, result: r });
    },

    setToUnit: (unit: string) => {
      const { category, fromUnit, inputValue } = get();
      const r = convert(category, fromUnit, unit, inputValue);
      set({ toUnit: unit, result: r });
    },

    setInputValue: (value: number) => {
      const { category, fromUnit, toUnit } = get();
      const r = convert(category, fromUnit, toUnit, value);
      set({ inputValue: value, result: r });
    },

    swapUnits: () => {
      const { category, fromUnit, toUnit, inputValue } = get();
      const r = convert(category, toUnit, fromUnit, inputValue);
      set({ fromUnit: toUnit, toUnit: fromUnit, result: r });
    },

    runConversion: () => {
      const { category, fromUnit, toUnit, inputValue } = get();
      const r = convert(category, fromUnit, toUnit, inputValue);
      set({ result: r });
    },
  };
});

export const useConvertStore = <T,>(selector: (state: ConvertStore) => T): T =>
  useStore(convertStore, selector);
