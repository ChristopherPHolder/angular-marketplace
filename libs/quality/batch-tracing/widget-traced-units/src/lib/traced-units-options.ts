/** What a market can choose about this widget. */
export interface TracedUnitsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRACED_UNITS_DEFAULTS: TracedUnitsOptions = {
  title: 'Units traced by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTracedUnitsOptions(
  options: Partial<TracedUnitsOptions> = {},
): TracedUnitsOptions {
  const chosen = { ...TRACED_UNITS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
