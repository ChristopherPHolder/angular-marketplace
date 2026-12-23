/** What a market can choose about this widget. */
export interface CycleTimeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CYCLE_TIME_DEFAULTS: CycleTimeOptions = {
  title: 'Cards by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCycleTimeOptions(
  options: Partial<CycleTimeOptions> = {},
): CycleTimeOptions {
  const chosen = { ...CYCLE_TIME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
