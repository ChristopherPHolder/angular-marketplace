/** What a market can choose about this widget. */
export interface CostOfWasteOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_OF_WASTE_DEFAULTS: CostOfWasteOptions = {
  title: 'Waste by group',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCostOfWasteOptions(
  options: Partial<CostOfWasteOptions> = {},
): CostOfWasteOptions {
  const chosen = { ...COST_OF_WASTE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
