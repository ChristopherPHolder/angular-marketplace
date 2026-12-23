/** What a market can choose about this widget. */
export interface ChangedOutcomesOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANGED_OUTCOMES_DEFAULTS: ChangedOutcomesOptions = {
  title: 'Changed outcomes',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readChangedOutcomesOptions(
  options: Partial<ChangedOutcomesOptions> = {},
): ChangedOutcomesOptions {
  return { ...CHANGED_OUTCOMES_DEFAULTS, ...options };
}
