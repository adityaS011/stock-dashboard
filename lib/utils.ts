export const isPositive = (n: number) => n >= 0;

export const formatCurrency = (value: number, currency = "USD"): string =>
  value.toLocaleString("en-US", { style: "currency", currency });

export const formatPercent = (value: number): string =>
  `${isPositive(value) ? "+" : ""}${value.toFixed(2)}%`;

export const formatLargeNumber = (value: number): string => {
  if (value >= 1_000_000_000_000) return `$${(value / 1_000_000_000_000).toFixed(2)}T`;
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  return formatCurrency(value);
};
