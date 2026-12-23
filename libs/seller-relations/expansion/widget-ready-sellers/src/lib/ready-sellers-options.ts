/** What a market can choose about this widget. */
export interface ReadySellersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const READY_SELLERS_DEFAULTS: ReadySellersOptions = {
  title: 'Ready to expand',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReadySellersOptions(
  options: Partial<ReadySellersOptions> = {},
): ReadySellersOptions {
  const chosen = { ...READY_SELLERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
