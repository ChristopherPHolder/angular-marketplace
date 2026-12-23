/** What a market can choose about this widget. */
export interface CycleDeadlineOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CYCLE_DEADLINE_DEFAULTS: CycleDeadlineOptions = {
  title: 'Cycle deadline',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCycleDeadlineOptions(
  options: Partial<CycleDeadlineOptions> = {},
): CycleDeadlineOptions {
  const chosen = { ...CYCLE_DEADLINE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
