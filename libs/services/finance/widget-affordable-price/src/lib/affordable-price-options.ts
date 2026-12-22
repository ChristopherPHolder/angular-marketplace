/** What a market can choose about this widget. */
export interface AffordablePriceOptions {
  readonly title: string;
  /** Over how many months at first. */
  readonly months: number;
}

export function readAffordablePriceOptions(
  options: Partial<AffordablePriceOptions> = {},
): AffordablePriceOptions {
  const chosen = {
    title: 'What can you afford?',
    months: 48,
    ...options,
  };
  return { ...chosen, months: Math.min(420, Math.max(6, chosen.months)) };
}
