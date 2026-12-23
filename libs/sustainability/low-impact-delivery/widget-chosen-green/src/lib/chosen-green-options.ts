/** What a market can choose about this widget. */
export interface ChosenGreenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHOSEN_GREEN_DEFAULTS: ChosenGreenOptions = {
  title: 'Carriers in use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChosenGreenOptions(
  options: Partial<ChosenGreenOptions> = {},
): ChosenGreenOptions {
  const chosen = { ...CHOSEN_GREEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
