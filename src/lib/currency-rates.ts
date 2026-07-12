// ============================================================
// currency-rates.ts — Taux de change simulés (mock)
// ============================================================
// En prod, fetch depuis https://api.exchangerate-api.com/v4/latest/EUR
// Exemple :
//   const res = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
//   const data = await res.json();
//   return data.rates;

export const EXCHANGE_RATES = {
  // Fiat
  EUR_USD: 1.08,
  EUR_GBP: 0.85,
  EUR_JPY: 161.5,
  EUR_CHF: 0.96,
  EUR_CAD: 1.47,
  EUR_AUD: 1.65,
  EUR_CNY: 7.85,

  // Cross
  USD_GBP: 0.787,
  USD_JPY: 149.5,

  // Crypto (simulé, non réel)
  BTC_EUR: 62_000,
  ETH_EUR: 3_200,
} as const;
