/** What a market can choose about this widget. */
export interface DaysOffLeftOptions {
  readonly title: string;
  readonly target: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DAYS_OFF_LEFT_DEFAULTS: DaysOffLeftOptions = {
  title: 'Days off',
  target: 30,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDaysOffLeftOptions(
  options: Partial<DaysOffLeftOptions> = {},
): DaysOffLeftOptions {
  const chosen = { ...DAYS_OFF_LEFT_DEFAULTS, ...options };
  return {
    ...chosen,
    target: Math.min(300, Math.max(1, chosen.target)),
  };
}
