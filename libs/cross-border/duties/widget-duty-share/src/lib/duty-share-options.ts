/** What a market can choose about this widget. */
export interface DutyShareOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUTY_SHARE_DEFAULTS: DutyShareOptions = {
  title: 'Where duty rules apply',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDutyShareOptions(
  options: Partial<DutyShareOptions> = {},
): DutyShareOptions {
  const chosen = { ...DUTY_SHARE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
