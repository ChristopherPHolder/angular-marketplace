/** What a market can choose about this widget. */
export interface OpenBillsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_BILLS_DEFAULTS: OpenBillsOptions = {
  title: 'Open bills',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenBillsOptions(
  options: Partial<OpenBillsOptions> = {},
): OpenBillsOptions {
  const chosen = { ...OPEN_BILLS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
