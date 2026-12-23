/** What a market can choose about this widget. */
export interface ResaleValueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESALE_VALUE_DEFAULTS: ResaleValueOptions = {
  title: 'Resale by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readResaleValueOptions(
  options: Partial<ResaleValueOptions> = {},
): ResaleValueOptions {
  const chosen = { ...RESALE_VALUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
