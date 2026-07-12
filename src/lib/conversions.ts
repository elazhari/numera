// ============================================================
// conversions.ts — Formules de conversion universelles
// ============================================================

/** Chaque catégorie est un Record<string, (val: number) => number> */

// ─── Devises (taux mockés, voir currency-rates.ts) ───
import { EXCHANGE_RATES } from './currency-rates';

export const currencyConversions: Record<string, (val: number) => number> = {
  'EUR→USD': (v) => v * EXCHANGE_RATES.EUR_USD,
  'USD→EUR': (v) => v / EXCHANGE_RATES.EUR_USD,
  'EUR→GBP': (v) => v * EXCHANGE_RATES.EUR_GBP,
  'GBP→EUR': (v) => v / EXCHANGE_RATES.EUR_GBP,
  'EUR→JPY': (v) => v * EXCHANGE_RATES.EUR_JPY,
  'JPY→EUR': (v) => v / EXCHANGE_RATES.EUR_JPY,
  'EUR→CHF': (v) => v * EXCHANGE_RATES.EUR_CHF,
  'CHF→EUR': (v) => v / EXCHANGE_RATES.EUR_CHF,
  'EUR→CAD': (v) => v * EXCHANGE_RATES.EUR_CAD,
  'CAD→EUR': (v) => v / EXCHANGE_RATES.EUR_CAD,
  'EUR→AUD': (v) => v * EXCHANGE_RATES.EUR_AUD,
  'AUD→EUR': (v) => v / EXCHANGE_RATES.EUR_AUD,
  'EUR→CNY': (v) => v * EXCHANGE_RATES.EUR_CNY,
  'CNY→EUR': (v) => v / EXCHANGE_RATES.EUR_CNY,
  'USD→GBP': (v) => v * EXCHANGE_RATES.USD_GBP,
  'GBP→USD': (v) => v / EXCHANGE_RATES.USD_GBP,
  'USD→JPY': (v) => v * EXCHANGE_RATES.USD_JPY,
  'JPY→USD': (v) => v / EXCHANGE_RATES.USD_JPY,
  // Crypto simulée
  'BTC→EUR': (v) => v * EXCHANGE_RATES.BTC_EUR,
  'EUR→BTC': (v) => v / EXCHANGE_RATES.BTC_EUR,
  'ETH→EUR': (v) => v * EXCHANGE_RATES.ETH_EUR,
  'EUR→ETH': (v) => v / EXCHANGE_RATES.ETH_EUR,
};

// ─── Longueur (facteur × mètre) ───
export const lengthConversions: Record<string, (val: number) => number> = {
  'm→km': (v) => v / 1000,
  'km→m': (v) => v * 1000,
  'm→cm': (v) => v * 100,
  'cm→m': (v) => v / 100,
  'm→mm': (v) => v * 1000,
  'mm→m': (v) => v / 1000,
  'cm→mm': (v) => v * 10,
  'mm→cm': (v) => v / 10,
  'km→cm': (v) => v * 100_000,
  'cm→km': (v) => v / 100_000,
  'm→inch': (v) => v * 39.3701,
  'inch→m': (v) => v / 39.3701,
  'm→ft': (v) => v * 3.28084,
  'ft→m': (v) => v / 3.28084,
  'm→yard': (v) => v * 1.09361,
  'yard→m': (v) => v / 1.09361,
  'm→mile': (v) => v / 1609.344,
  'mile→m': (v) => v * 1609.344,
  'km→mile': (v) => v / 1.609344,
  'mile→km': (v) => v * 1.609344,
  'ft→inch': (v) => v * 12,
  'inch→ft': (v) => v / 12,
  'ft→yard': (v) => v / 3,
  'yard→ft': (v) => v * 3,
};

// ─── Poids (facteur × kg) ───
export const weightConversions: Record<string, (val: number) => number> = {
  'kg→g': (v) => v * 1000,
  'g→kg': (v) => v / 1000,
  'kg→mg': (v) => v * 1_000_000,
  'mg→kg': (v) => v / 1_000_000,
  'g→mg': (v) => v * 1000,
  'mg→g': (v) => v / 1000,
  'kg→lb': (v) => v * 2.20462,
  'lb→kg': (v) => v / 2.20462,
  'kg→oz': (v) => v * 35.274,
  'oz→kg': (v) => v / 35.274,
  'g→oz': (v) => v / 28.3495,
  'oz→g': (v) => v * 28.3495,
  'lb→oz': (v) => v * 16,
  'oz→lb': (v) => v / 16,
  'kg→tonne': (v) => v / 1000,
  'tonne→kg': (v) => v * 1000,
  'lb→tonne': (v) => v / 2204.62,
  'tonne→lb': (v) => v * 2204.62,
};

// ─── Température ───
export const temperatureConversions: Record<string, (val: number) => number> = {
  '°C→°F': (v) => v * 9 / 5 + 32,
  '°F→°C': (v) => (v - 32) * 5 / 9,
  '°C→K': (v) => v + 273.15,
  'K→°C': (v) => v - 273.15,
  '°F→K': (v) => (v - 32) * 5 / 9 + 273.15,
  'K→°F': (v) => (v - 273.15) * 9 / 5 + 32,
};

// ─── Volume (facteur × L) ───
export const volumeConversions: Record<string, (val: number) => number> = {
  'L→mL': (v) => v * 1000,
  'mL→L': (v) => v / 1000,
  'L→m³': (v) => v / 1000,
  'm³→L': (v) => v * 1000,
  'mL→m³': (v) => v / 1_000_000,
  'm³→mL': (v) => v * 1_000_000,
  'L→gallon': (v) => v / 3.78541,
  'gallon→L': (v) => v * 3.78541,
  'L→pint': (v) => v * 2.11338,
  'pint→L': (v) => v / 2.11338,
  'gallon→pint': (v) => v * 8,
  'pint→gallon': (v) => v / 8,
  'm³→gallon': (v) => v * 264.172,
  'gallon→m³': (v) => v / 264.172,
};

// ─── Surface (facteur × m²) ───
export const areaConversions: Record<string, (val: number) => number> = {
  'm²→km²': (v) => v / 1_000_000,
  'km²→m²': (v) => v * 1_000_000,
  'm²→ha': (v) => v / 10_000,
  'ha→m²': (v) => v * 10_000,
  'm²→acre': (v) => v / 4046.86,
  'acre→m²': (v) => v * 4046.86,
  'm²→ft²': (v) => v * 10.7639,
  'ft²→m²': (v) => v / 10.7639,
  'ha→acre': (v) => v * 2.47105,
  'acre→ha': (v) => v / 2.47105,
  'km²→ha': (v) => v * 100,
  'ha→km²': (v) => v / 100,
  'km²→acre': (v) => v * 247.105,
  'acre→km²': (v) => v / 247.105,
  'ft²→acre': (v) => v / 43560,
  'acre→ft²': (v) => v * 43560,
};

// ─── Vitesse ───
export const speedConversions: Record<string, (val: number) => number> = {
  'km/h→m/s': (v) => v / 3.6,
  'm/s→km/h': (v) => v * 3.6,
  'km/h→mph': (v) => v / 1.609344,
  'mph→km/h': (v) => v * 1.609344,
  'km/h→knot': (v) => v / 1.852,
  'knot→km/h': (v) => v * 1.852,
  'm/s→mph': (v) => v * 2.23694,
  'mph→m/s': (v) => v / 2.23694,
  'm/s→knot': (v) => v * 1.94384,
  'knot→m/s': (v) => v / 1.94384,
  'mph→knot': (v) => v / 1.15078,
  'knot→mph': (v) => v * 1.15078,
};

// ─── Données (base 1024) ───
const DATA_UNITS = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'] as const;

function makeDataConversions(): Record<string, (val: number) => number> {
  const record: Record<string, (val: number) => number> = {};
  for (let i = 0; i < DATA_UNITS.length; i++) {
    for (let j = 0; j < DATA_UNITS.length; j++) {
      if (i === j) continue;
      const diff = j - i;
      const factor = Math.pow(1024, diff);
      record[`${DATA_UNITS[i]}→${DATA_UNITS[j]}`] = (v: number) => v * factor;
    }
  }
  return record;
}

export const dataConversions: Record<string, (val: number) => number> = makeDataConversions();

// ─── Temps ───
export const timeConversions: Record<string, (val: number) => number> = {
  's→min': (v) => v / 60,
  'min→s': (v) => v * 60,
  'min→h': (v) => v / 60,
  'h→min': (v) => v * 60,
  'h→jour': (v) => v / 24,
  'jour→h': (v) => v * 24,
  'jour→semaine': (v) => v / 7,
  'semaine→jour': (v) => v * 7,
  'jour→mois': (v) => v / 30.4375,
  'mois→jour': (v) => v * 30.4375,
  'mois→année': (v) => v / 12,
  'année→mois': (v) => v * 12,
  's→h': (v) => v / 3600,
  'h→s': (v) => v * 3600,
  's→jour': (v) => v / 86400,
  'jour→s': (v) => v * 86400,
  'semaine→année': (v) => v / 52.1786,
  'année→semaine': (v) => v * 52.1786,
};

// ─── Registre unifié ───
export const CATEGORIES = {
  currency: { label: 'Devises', icon: '💱', conversions: currencyConversions },
  length: { label: 'Longueur', icon: '📏', conversions: lengthConversions },
  weight: { label: 'Poids', icon: '⚖️', conversions: weightConversions },
  temperature: { label: 'Température', icon: '🌡️', conversions: temperatureConversions },
  volume: { label: 'Volume', icon: '🧪', conversions: volumeConversions },
  area: { label: 'Surface', icon: '📐', conversions: areaConversions },
  speed: { label: 'Vitesse', icon: '🚀', conversions: speedConversions },
  data: { label: 'Données', icon: '💾', conversions: dataConversions },
  time: { label: 'Temps', icon: '⏱️', conversions: timeConversions },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

/** Déduit les unités uniques à partir des clés de conversion du style "EUR→USD" */
export function getUnits(category: CategoryKey): string[] {
  const conversions = CATEGORIES[category].conversions;
  const units = new Set<string>();
  for (const key of Object.keys(conversions)) {
    const [from] = key.split('→');
    units.add(from);
  }
  return Array.from(units).sort();
}

/** Effectue une conversion et retourne le résultat (null si paire non trouvée) */
export function convert(
  category: CategoryKey,
  fromUnit: string,
  toUnit: string,
  value: number,
): number | null {
  const conversions = CATEGORIES[category].conversions;
  const key = `${fromUnit}→${toUnit}`;
  const fn = conversions[key];
  if (!fn) return null;
  return fn(value);
}
