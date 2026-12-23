/** What a market can choose about this widget. */
export interface SaleTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SALE_TOTAL_DEFAULTS: SaleTotalOptions = {
  title: 'Sale total',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSaleTotalOptions(
  options: Partial<SaleTotalOptions> = {},
): SaleTotalOptions {
  const chosen = { ...SALE_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
