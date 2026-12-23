/** What a market can choose about this widget. */
export interface AttainmentTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ATTAINMENT_TODAY_DEFAULTS: AttainmentTodayOptions = {
  title: 'Solved in time',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAttainmentTodayOptions(
  options: Partial<AttainmentTodayOptions> = {},
): AttainmentTodayOptions {
  return { ...ATTAINMENT_TODAY_DEFAULTS, ...options };
}
