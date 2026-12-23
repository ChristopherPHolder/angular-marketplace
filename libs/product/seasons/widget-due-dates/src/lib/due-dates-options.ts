/** What a market can choose about this widget. */
export interface DueDatesOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_DATES_DEFAULTS: DueDatesOptions = {
  title: 'What is due when',
  attribute: 'due-dates',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDueDatesOptions(
  options: Partial<DueDatesOptions> = {},
): DueDatesOptions {
  return { ...DUE_DATES_DEFAULTS, ...options };
}
