/** What a market can choose about this widget. */
export interface OverchargesFoundOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERCHARGES_FOUND_DEFAULTS: OverchargesFoundOptions = {
  title: 'Overcharges',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverchargesFoundOptions(
  options: Partial<OverchargesFoundOptions> = {},
): OverchargesFoundOptions {
  const chosen = { ...OVERCHARGES_FOUND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
