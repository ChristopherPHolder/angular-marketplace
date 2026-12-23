/** What a market can choose about this widget. */
export interface AgingReturnsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const AGING_RETURNS_DEFAULTS: AgingReturnsOptions = {
  title: 'Aging returns',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAgingReturnsOptions(
  options: Partial<AgingReturnsOptions> = {},
): AgingReturnsOptions {
  const chosen = { ...AGING_RETURNS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
