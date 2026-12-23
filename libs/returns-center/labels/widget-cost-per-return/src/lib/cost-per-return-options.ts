/** What a market can choose about this widget. */
export interface CostPerReturnOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COST_PER_RETURN_DEFAULTS: CostPerReturnOptions = {
  title: 'Carriers for returns',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCostPerReturnOptions(
  options: Partial<CostPerReturnOptions> = {},
): CostPerReturnOptions {
  return { ...COST_PER_RETURN_DEFAULTS, ...options };
}
