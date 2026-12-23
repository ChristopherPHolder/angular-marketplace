/** What a market can choose about this widget. */
export interface OnDutyOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ON_DUTY_DEFAULTS: OnDutyOptions = {
  title: 'On duty',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOnDutyOptions(
  options: Partial<OnDutyOptions> = {},
): OnDutyOptions {
  const chosen = { ...ON_DUTY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
