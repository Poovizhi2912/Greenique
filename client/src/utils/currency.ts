/** Approximate conversion for catalog prices stored as USD-like values. */
export function usdToInr(usd: number): number {
  return Math.round(usd * 83);
}

/** Format amounts in INR for display. */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}