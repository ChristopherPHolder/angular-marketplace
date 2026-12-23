/** What a market can choose about this widget. */
export interface ChecksTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHECKS_TODAY_DEFAULTS: ChecksTodayOptions = {
  title: 'Checks done',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readChecksTodayOptions(
  options: Partial<ChecksTodayOptions> = {},
): ChecksTodayOptions {
  return { ...CHECKS_TODAY_DEFAULTS, ...options };
}
