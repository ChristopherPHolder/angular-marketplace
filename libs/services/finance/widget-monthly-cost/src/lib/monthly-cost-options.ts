/** What a market can choose about this widget. */
export interface MonthlyCostOptions {
  readonly title: string;
  /** How many months to start with. 0 takes what is usual for the price. */
  readonly months: number;
  /** In percent of the price, what people pay at once at first. */
  readonly down: number;
}

export function readMonthlyCostOptions(
  options: Partial<MonthlyCostOptions> = {},
): MonthlyCostOptions {
  const chosen = { title: 'Pay it over time', months: 0, down: 20, ...options };
  return {
    ...chosen,
    months: Math.min(420, Math.max(0, chosen.months)),
    down: Math.min(90, Math.max(0, chosen.down)),
  };
}
